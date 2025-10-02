const express = require('express')
const cors = require('cors')
const { Connection, PublicKey } = require('@solana/web3.js')
const { TldParser } = require('@onsol/tldparser')

const app = express()
app.use(cors())
app.use(express.json())

const RPC_URL = 'https://mainnet.helius-rpc.com/?api-key=ba2c6fdc-ac48-45d7-8749-b16607ca4440'
const connection = new Connection(RPC_URL)
const parser = new TldParser(connection)

app.post('/get-domains', async (req, res) => {
  try {
    const wallet = req.body.wallet;
    console.log('Входящий запрос на обработку доменных имен.')
    const domains = await parser.getParsedAllUserDomains(new PublicKey(wallet), 1)
    const fetchedDomains = (domains || []).map(item => item.domain)
    res.json(fetchedDomains)
  } catch (err) {
    console.error('ошибка', err.message)
    res.status(500).json({ error: err.message })}
})
app.listen(3000, () => console.log('Сервер запущен на http://localhost:3000'))