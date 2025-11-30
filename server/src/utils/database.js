const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/hms_core';

// Connection to the core database (Tenants, Global Config)
let coreConnection;

const connectCoreDB = async () => {
    if (coreConnection) return coreConnection;

    try {
        coreConnection = await mongoose.connect(MONGO_URI);
        console.log('Connected to Core DB');
        return coreConnection;
    } catch (error) {
        console.error('Core DB Connection Error:', error);
        throw error;
    }
};

// Cache for tenant connections
const tenantConnections = {};

const getTenantDB = async (tenantId) => {
    if (tenantConnections[tenantId]) return tenantConnections[tenantId];

    // Here we would look up the tenant to get their DB name if needed, 
    // but for now we assume a naming convention or pass the dbName.
    // Ideally, we fetch the tenant from Core DB first.

    // NOTE: In a real app, we should look up the tenant in the Core DB to get the dbName.
    // For this implementation, we will assume the caller passes the correct DB name or we derive it.
    // Let's assume we derive it: hms_tenant_{tenantId}

    const dbName = `hms_tenant_${tenantId}`;
    const tenantUri = MONGO_URI.replace('hms_core', dbName);

    try {
        const conn = await mongoose.createConnection(tenantUri).asPromise();
        tenantConnections[tenantId] = conn;
        console.log(`Connected to Tenant DB: ${dbName}`);
        return conn;
    } catch (error) {
        console.error(`Tenant DB Connection Error (${dbName}):`, error);
        throw error;
    }
};

module.exports = { connectCoreDB, getTenantDB };
