// StyleSense SL - Core Ontology
// Nodes:
// (:Person) user/consumer
// (:Creator) local designer/seller
// (:Item) fashion item
// (:StyleTag) style categories

// Relationships:
// (:Person)-[:PREFERS]->(:StyleTag)
// (:Person)-[:LIKES]->(:Item)
// (:Item)-[:TAGGED_WITH]->(:StyleTag)
// (:Creator)-[:LISTS]->(:Item)

// Constraint setup
CREATE CONSTRAINT person_id IF NOT EXISTS FOR (p:Person) REQUIRE p.id IS UNIQUE;
CREATE CONSTRAINT creator_id IF NOT EXISTS FOR (c:Creator) REQUIRE c.id IS UNIQUE;
CREATE CONSTRAINT item_id IF NOT EXISTS FOR (i:Item) REQUIRE i.id IS UNIQUE;
CREATE CONSTRAINT styletag_name IF NOT EXISTS FOR (t:StyleTag) REQUIRE t.name IS UNIQUE;

// Save preferences
MERGE (p:Person {id: $userId})
MERGE (t:StyleTag {name: $style})
MERGE (p)-[:PREFERS]->(t);

// Like an item
MERGE (p:Person {id: $userId})
MERGE (i:Item {id: $itemId})
MERGE (p)-[:LIKES]->(i);

// Creator lists item and tags it
MERGE (c:Creator {id: $creatorId})
MERGE (i:Item {id: $itemId})
MERGE (t:StyleTag {name: $styleTag})
MERGE (c)-[:LISTS]->(i)
MERGE (i)-[:TAGGED_WITH]->(t);

// Recommendation query (base)
MATCH (p:Person {id: $userId})-[:PREFERS]->(t:StyleTag)
MATCH (i:Item)-[:TAGGED_WITH]->(t)
RETURN i
LIMIT 10;

// Recommendation query (enriched)
MATCH (p:Person {id: $userId})-[:PREFERS]->(t:StyleTag)
MATCH (i:Item)-[:TAGGED_WITH]->(t)
OPTIONAL MATCH (c:Creator)-[:LISTS]->(i)
OPTIONAL MATCH (similar:Person)-[:LIKES]->(i)
RETURN i,
	   collect(DISTINCT c.name) AS creatorNames,
	   count(DISTINCT similar) AS socialProof
ORDER BY socialProof DESC
LIMIT 10;
