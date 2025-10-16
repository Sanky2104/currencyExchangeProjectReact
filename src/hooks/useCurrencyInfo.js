import { useEffect, useState } from "react"

const useCurrencyInfo = (from = 'USD', to, amount) => {
    const [convertedAmount, setConvertedAmount] = useState(0)
    const [options, setOptions] = useState([])
    useEffect(() => {
        const fetchRates = async () => {
            try {
                const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
                const data = await response.json()
                if (data && data.rates) {
                    setOptions(Object.keys(data.rates));
                    if (to && amount && data.rates[to]) {
                        // document.getElementById('convertedAmount').innerText = data.rates[to] * amount;
                        setConvertedAmount(data.rates[to] * amount)
                    }
                }
            } catch (error) {
                console.log(error)
            }
        }

        fetchRates()
    }, [from, to, amount])
    return {options, convertedAmount}
}

export default useCurrencyInfo