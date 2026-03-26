const neo4j = require("neo4j-driver");

const NEO4J_URI = process.env.NEO4J_URI || "neo4j+s://0c8d9650.databases.neo4j.io";
const NEO4J_USERNAME = process.env.NEO4J_USERNAME || "neo4j";
const NEO4J_PASSWORD = process.env.NEO4J_PASSWORD || "password";
const NEO4J_DATABASE = process.env.NEO4J_DATABASE || "0c8d9650";

// Single shared Neo4j driver instance for the entire backend process.
const driver = neo4j.driver(
  NEO4J_URI,
  neo4j.auth.basic(NEO4J_USERNAME, NEO4J_PASSWORD)
);

function getDriver() {
  return driver;
}

function getReadSession(database = NEO4J_DATABASE) {
  return driver.session({ database, defaultAccessMode: neo4j.session.READ });
}

function getWriteSession(database = NEO4J_DATABASE) {
  return driver.session({ database, defaultAccessMode: neo4j.session.WRITE });
}

async function verifyNeo4jConnection() {
  await driver.verifyConnectivity();
}

async function closeNeo4jDriver() {
  await driver.close();
}

module.exports = {
  NEO4J_DATABASE,
  closeNeo4jDriver,
  driver,
  getDriver,
  getReadSession,
  getWriteSession,
  verifyNeo4jConnection
};
