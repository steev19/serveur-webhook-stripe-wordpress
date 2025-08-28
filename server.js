// server.js
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Stockage temporaire des webhooks
let webhooks = [];

// Liste des événements que tu veux écouter pour ton plugin
const relevantEvents = [
    'issuing_authorization.created',
    'issuing_authorization.updated',
    'issuing_transaction.created',
    'issuing_transaction.updated',
    'issuing_transaction.purchase_details_receipt_updated'
];

// Endpoint Stripe Webhook
app.post('/stripe-webhook', (req, res) => {
    const event = req.body;

    // Stocker uniquement les événements pertinents
    if (relevantEvents.includes(event.type)) {
        webhooks.push(event);
        console.log('Webhook reçu:', event.type, event.id);
    }

    // Répondre rapidement pour éviter les échecs Stripe
    res.status(200).send('ok');
});

// Endpoint pour récupérer les webhooks depuis WordPress local
app.get('/get-webhooks', (req, res) => {
    res.json(webhooks);
});

// Port configuré par Render ou défaut
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
