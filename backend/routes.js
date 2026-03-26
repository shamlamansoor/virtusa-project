const express = require("express");

const { getReadSession, getWriteSession } = require("./neo4j");

const router = express.Router();

// Save quiz preferences into graph ontology:
// (p:Person)-[:PREFERS]->(t:StyleTag)
// Optional profile context is stored on Person node.
router.post("/save-preferences", async (req, res) => {
  const { userId, style, color, category } = req.body;

  if (!userId || !style || !color || !category) {
    return res.status(400).json({ error: "userId, style, color and category are required" });
  }

  const session = getWriteSession();

  try {
    console.log("[save-preferences] Request:", { userId, style, color, category });

    const query = `
      MERGE (u:User {id: $userId})
      MERGE (s:Style {name: $style})
      MERGE (c:Color {name: $color})
      MERGE (cat:Category {name: $category})

      MERGE (u)-[:PREFERS]->(s)
      MERGE (u)-[:LIKES_COLOR]->(c)
      MERGE (u)-[:INTERESTED_IN]->(cat)
      
      RETURN u, s, c, cat
    `;

    await session.run(query, { userId, style, color, category });

    console.log("[save-preferences] Saved successfully for user:", userId);
    return res.status(200).json({ message: "Preferences saved successfully" });
  } catch (error) {
    console.error("[save-preferences] Failed:", error);
    return res.status(500).json({ error: "Failed to save preferences" });
  } finally {
    await session.close();
  }
});

// Save a direct user like relationship to an item.
router.post("/like-item", async (req, res) => {
  const { userId, itemId } = req.body;

  if (!userId || !itemId) {
    return res.status(400).json({ error: "userId and itemId are required" });
  }

  const session = getWriteSession();

  try {
    console.log("[like-item] Request:", { userId, itemId });

    const query = `
      MERGE (u:Person {id: $userId})
      MERGE (i:Item {id: $itemId})
      MERGE (u)-[:LIKES]->(i)
      RETURN u, i
    `;

    await session.run(query, { userId, itemId });
    console.log("[like-item] Saved successfully for user:", userId);
    return res.status(200).json({ message: "Item liked successfully" });
  } catch (error) {
    console.error("[like-item] Failed:", error);
    return res.status(500).json({ error: "Failed to like item" });
  } finally {
    await session.close();
  }
});

// Ingest creator listings and style tags into graph:
// (c:Creator)-[:LISTS]->(i:Item)-[:TAGGED_WITH]->(t:StyleTag)
router.post("/upsert-item", async (req, res) => {
  const { creatorId, creatorName, itemId, title, imageUrl, category, styleTags, location } = req.body;

  if (!creatorId || !itemId || !title || !Array.isArray(styleTags) || styleTags.length === 0) {
    return res.status(400).json({
      error: "creatorId, itemId, title and at least one style tag are required"
    });
  }

  const session = getWriteSession();

  try {
    console.log("[upsert-item] Request:", { creatorId, itemId, title, styleTags });

    const query = `
      MERGE (c:Creator {id: $creatorId})
      ON CREATE SET c.createdAt = datetime()
      SET c.name = coalesce($creatorName, c.name),
          c.location = coalesce($location, c.location),
          c.updatedAt = datetime()

      MERGE (i:Item {id: $itemId})
      ON CREATE SET i.createdAt = datetime()
      SET i.title = $title,
          i.imageUrl = $imageUrl,
          i.category = $category,
          i.updatedAt = datetime()

      MERGE (c)-[:LISTS]->(i)

      WITH i
      UNWIND $styleTags AS styleTag
      MERGE (t:StyleTag {name: styleTag})
      MERGE (i)-[:TAGGED_WITH]->(t)

      RETURN i
    `;

    await session.run(query, {
      creatorId,
      creatorName: creatorName || null,
      itemId,
      title,
      imageUrl: imageUrl || null,
      category: category || null,
      styleTags,
      location: location || null
    });

    console.log("[upsert-item] Saved successfully for item:", itemId);
    return res.status(200).json({ message: "Item upserted successfully" });
  } catch (error) {
    console.error("[upsert-item] Failed:", error);
    return res.status(500).json({ error: "Failed to upsert item" });
  } finally {
    await session.close();
  }
});

// Fetch recommendations using style preference ontology:
// (p:Person)-[:PREFERS]->(t:StyleTag)
// (i:Item)-[:TAGGED_WITH]->(t:StyleTag)
// (c:Creator)-[:LISTS]->(i:Item)
router.get("/recommendations/:userId", async (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    return res.status(400).json({ error: "userId is required" });
  }

  const session = getReadSession();

  try {
    console.log("[recommendations] Loading for user:", userId);

    const query = `
      MATCH (p:Person {id: $userId})-[:PREFERS]->(t:StyleTag)
      MATCH (i:Item)-[:TAGGED_WITH]->(t)
      OPTIONAL MATCH (c:Creator)-[:LISTS]->(i)
      RETURN i,
             collect(distinct c.name)[0] AS creatorName,
             collect(distinct c.location)[0] AS creatorLocation
      LIMIT 10
    `;

    const result = await session.run(query, { userId });

    const recommendations = result.records.map((record) => {
      const itemNode = record.get("i");
      return {
        id: itemNode.properties.id || null,
        ...itemNode.properties,
        creatorName: record.get("creatorName") || null,
        creatorLocation: record.get("creatorLocation") || null
      };
    });

    console.log("[recommendations] Count:", recommendations.length);
    return res.status(200).json({ recommendations });
  } catch (error) {
    console.error("[recommendations] Failed:", error);
    return res.status(500).json({ error: "Failed to fetch recommendations" });
  } finally {
    await session.close();
  }
});

// Seed sample creators/items/style tags for quick project demo.
router.post("/seed-demo-data", async (req, res) => {
  const session = getWriteSession();

  try {
    const query = `
      MERGE (c1:Creator {id: "creator-1"})
      SET c1.name = "Kandy Crafts", c1.location = "Kandy"
      MERGE (c2:Creator {id: "creator-2"})
      SET c2.name = "Colombo Street Lab", c2.location = "Colombo"

      MERGE (i1:Item {id: "item-1"})
      SET i1.title = "Linen Casual Shirt", i1.category = "Shirts",
          i1.imageUrl = "https://placehold.co/600x400?text=Linen+Casual+Shirt"
      MERGE (i2:Item {id: "item-2"})
      SET i2.title = "Classic Formal Blazer", i2.category = "Jackets",
          i2.imageUrl = "https://placehold.co/600x400?text=Formal+Blazer"
      MERGE (i3:Item {id: "item-3"})
      SET i3.title = "Sporty Urban Sneakers", i3.category = "Shoes",
          i3.imageUrl = "https://placehold.co/600x400?text=Urban+Sneakers"

      MERGE (s1:StyleTag {name: "Casual"})
      MERGE (s2:StyleTag {name: "Formal"})
      MERGE (s3:StyleTag {name: "Sporty"})

      MERGE (c1)-[:LISTS]->(i1)
      MERGE (c1)-[:LISTS]->(i2)
      MERGE (c2)-[:LISTS]->(i3)

      MERGE (i1)-[:TAGGED_WITH]->(s1)
      MERGE (i2)-[:TAGGED_WITH]->(s2)
      MERGE (i3)-[:TAGGED_WITH]->(s3)
    `;

    await session.run(query);
    return res.status(200).json({ message: "Demo graph data seeded" });
  } catch (error) {
    console.error("[seed-demo-data] Failed:", error);
    return res.status(500).json({ error: "Failed to seed demo data" });
  } finally {
    await session.close();
  }
});

module.exports = router;
