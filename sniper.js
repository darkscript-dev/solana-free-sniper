require('dotenv').config();
const { Connection, PublicKey } = require('@solana/web3.js');


const HELIUS_WSS_URL = process.env.HELIUS_WSS_URL;
const HELIUS_HTTP_URL = process.env.HELIUS_HTTP_URL;

const connection = new Connection(HELIUS_HTTP_URL, {
    wsEndpoint: HELIUS_WSS_URL
});


const RAYDIUM_PROGRAM_ID = new PublicKey("675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8");

console.log("----------------------------------------");
console.log("🚀 SOLANA SNIPER (FREE TIER) IS RUNNING");
console.log("📡 Listening for Raydium Liquidity Injections...");
console.log("----------------------------------------");

async function main() {
    
    
    connection.onLogs(
        RAYDIUM_PROGRAM_ID,
        async (logs) => {
            try {
                
                const isNewPool = logs.logs.some(log => log.includes("initialize2"));

                if (isNewPool) {
                    const timestamp = new Date().toISOString();
                    const signature = logs.signature;

                    console.log(`\n🔔 NEW POOL DETECTED at ${timestamp}`);
                    console.log(`🔗 Tx: https://solscan.io/tx/${signature}`);

                    
                    
                    console.log(`🔎 Analyzing Transaction for Token Address...`);
                    
                    
                    const tx = await connection.getParsedTransaction(signature, {
                        maxSupportedTransactionVersion: 0,
                        commitment: "confirmed"
                    });

                    if(tx && tx.meta && !tx.meta.err) {
                       
                        console.log("✅ Liquidity Added! Market is live.");
                        console.log("👉 Go to DexScreener and paste the Tx Signature to see the token.");
                        
                        console.log("⏱️ STARTING 60-SECOND PAPER TRADE...");
                        
                       
                        setTimeout(() => {
                            console.log(`🏁 60 Seconds passed for ${signature}`);
                            console.log(`📉 Check chart now. Did it go up?`);
                        }, 60000);
                    }
                }
            } catch (err) {
               
            }
        },
        "processed" 
    );
}

main();