#!/usr/bin/env node

process.env.NODE_ENV = "production";

const path = require("node:path");
const express = require("express");
const { createRequestHandler } = require("expo-server/adapter/express");

const app = express();
const clientBuildDir = path.join(process.cwd(), "dist/client");
const serverBuildDir = path.join(process.cwd(), "dist/server");

app.use(express.static(clientBuildDir));
app.all("/{*all}", createRequestHandler({ build: serverBuildDir }));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Repro server listening on http://localhost:${port}`);
});
