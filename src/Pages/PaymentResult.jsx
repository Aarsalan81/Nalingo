import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Cookies from 'js-cookie'


export default function PaymentResult() {
    const [params] = useSearchParams();
    const Status = params.get('Status');
    const Authority = params.get('Authority')
    const transactionId = params.get('transactionId')
    const [refId, setRefId] = useState();


    const getDate = async () => {
        const token = Cookies.get('user_data')
        const res = await axios.post('https://api.nalingo.com/api/payments/verify', { transactionId, Authority, Status }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        setRefId(res.data.refId)
        console.log(res);
    }

    useEffect(() => {
        console.log('Transaction ID:', transactionId);
        console.log('Authority:', Authority);
        console.log('Status:', Status);
        try {
            getDate()
        } catch (err) {
            console.log(err);
        }
    })

    const getStatusContent = () => {
        if (Status === "OK") {
            return (
                <>
                    <h1 className="text-green-600 text-2xl font-bold mb-3">✅ پرداخت موفق</h1>
                    <p className="text-gray-700 text-base">
                        کد رهگیری شما: <span className="font-mono text-blue-700">{refId}</span>
                    </p>
                </>
            );
        } else if (Status === "NOK") {
            return (
                <>
                    <h1 className="text-yellow-500 text-2xl font-bold mb-3">⚠️ پرداخت لغو شد</h1>
                    <p className="text-gray-700 text-base">شما عملیات پرداخت را لغو کردید.</p>
                </>
            );
        }
        else {
            return (
                <>
                    <h1 className="text-red-600 text-2xl font-bold mb-3">❌ پرداخت ناموفق</h1>
                    <p className="text-gray-700 text-base">مشکلی در پرداخت رخ داد. لطفاً دوباره تلاش کنید.</p>
                </>
            );
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-md text-center">
                {getStatusContent()}
                <Link
                    className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-black font-medium py-2 px-6 rounded-lg transition-colors"
                    to={'/'}
                >
                    بازگشت به سایت
                </Link>
            </div>
        </div>
    );
}
