const axios = require('axios');
const crypto = require('crypto');

const createSignature = (refId) => {
    const username = process.env.DIGIFLAZZ_USERNAME || '';
    const apiKey = process.env.DIGIFLAZZ_API_KEY || '';
    return crypto.createHash('md5').update(username + apiKey + refId).digest('hex');
};

const createTransaction = async ({ sku, customerNo, refId }) => {
    // In development mode or without credentials, return mock response
    const isDev = process.env.NODE_ENV === 'development';
    const hasCreds = process.env.DIGIFLAZZ_USERNAME && process.env.DIGIFLAZZ_USERNAME !== 'your_digiflazz_username';

    if (isDev && !hasCreds) {
        console.log('[DIGIFLAZZ] Mock mode: skipping real API call');
        return {
            success: true,
            mock: true,
            ref_id: refId,
            sku,
            customer_no: customerNo,
            status: 'Sukses',
            message: 'Mock transaction successful (dev mode)',
        };
    }

    try {
        const sign = createSignature(refId);

        const payload = {
            username: process.env.DIGIFLAZZ_USERNAME,
            buyer_sku_code: sku,
            customer_no: customerNo,
            ref_id: refId,
            sign,
        };

        const response = await axios.post(
            `${process.env.DIGIFLAZZ_BASE_URL || 'https://api.digiflazz.com/v1'}/transaction`,
            payload,
            { headers: { 'Content-Type': 'application/json' }, timeout: 30000 }
        );

        return handleResponse(response.data);
    } catch (error) {
        const errData = error.response?.data || { message: error.message };
        console.error('[DIGIFLAZZ] Transaction failed:', errData);
        throw new Error(`Digiflazz API error: ${errData.message || error.message}`);
    }
};

const handleResponse = (responseData) => {
    const data = responseData?.data || responseData;

    if (!data) {
        throw new Error('Empty response from Digiflazz API');
    }

    const status = data.status?.toLowerCase();

    return {
        success: status === 'sukses',
        pending: status === 'pending',
        failed: status === 'gagal',
        ref_id: data.ref_id,
        sku: data.buyer_sku_code,
        customer_no: data.customer_no,
        status: data.status,
        message: data.message,
        sn: data.sn || null,
        raw: data,
    };
};

const retryFailedTransactions = async (prisma) => {
    try {
        const failedRedeems = await prisma.redeem.findMany({
            where: {
                status: 'pending',
                reward: { category: { in: ['pulsa', 'voucher_belanja'] } },
                created_at: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }, // last 24h
            },
            include: { reward: true },
            take: 10,
        });

        console.log(`[DIGIFLAZZ] Retrying ${failedRedeems.length} pending transactions...`);

        for (const redeem of failedRedeems) {
            if (!redeem.reward.digiflazz_sku) continue;

            try {
                const result = await createTransaction({
                    sku: redeem.reward.digiflazz_sku,
                    customerNo: redeem.phone_number,
                    refId: redeem.ref_id,
                });

                await prisma.redeem.update({
                    where: { id: redeem.id },
                    data: {
                        status: result.success ? 'completed' : 'pending',
                        api_response: result,
                    },
                });
            } catch (err) {
                console.error(`[DIGIFLAZZ] Retry failed for redeem ${redeem.id}:`, err.message);
            }
        }
    } catch (error) {
        console.error('[DIGIFLAZZ] retryFailedTransactions error:', error.message);
    }
};

const digiflazzService = { createTransaction, handleResponse, retryFailedTransactions };

module.exports = { digiflazzService };
