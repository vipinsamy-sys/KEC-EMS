const prisma = require("../db/prismaClient");
const httpError = require("../utils/httpError");
const { modelMap, excludedFields } = require("../config/adminModels");

function resolveModel(modelParam) {
    const modelName = modelMap[modelParam];
    if (!modelName) throw httpError(404, `Unknown model "${modelParam}"`);
    return modelName;
}

function stripFields(modelParam, record) {
    if (!record) return record;
    const fields = excludedFields[modelParam];
    if (!fields) return record;

    const clean = { ...record };
    fields.forEach((field) => delete clean[field]);
    return clean;
}

async function list(req, res) {
    const modelName = resolveModel(req.params.model);
    const records = await prisma[modelName].findMany();
    res.json({ records: records.map((r) => stripFields(req.params.model, r)) });
}

async function getOne(req, res) {
    const modelName = resolveModel(req.params.model);
    const id = Number(req.params.id);

    const record = await prisma[modelName].findUnique({ where: { id } });
    if (!record) throw httpError(404, "Record not found");

    res.json({ record: stripFields(req.params.model, record) });
}

async function create(req, res) {
    const modelName = resolveModel(req.params.model);
    const record = await prisma[modelName].create({ data: req.body });
    res.status(201).json({ record: stripFields(req.params.model, record) });
}

async function update(req, res) {
    const modelName = resolveModel(req.params.model);
    const id = Number(req.params.id);

    const record = await prisma[modelName].update({ where: { id }, data: req.body });
    res.json({ record: stripFields(req.params.model, record) });
}

async function remove(req, res) {
    const modelName = resolveModel(req.params.model);
    const id = Number(req.params.id);

    await prisma[modelName].delete({ where: { id } });
    res.status(204).send();
}

module.exports = { list, getOne, create, update, remove };