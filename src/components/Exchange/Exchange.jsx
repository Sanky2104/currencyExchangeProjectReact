import React, { useState } from 'react'
import useCurrencyInfo from '../../hooks/useCurrencyInfo'

function Exchange() {

  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('INR')
  const [amount, setAmount] = useState(1)
  const { options, convertedAmount } = useCurrencyInfo(from, to, amount)

  const handleSwap = () => {
    const temp = from
    setFrom(to)
    setTo(temp)
  }

  const handleConvert = () => {
    // const inputValue = Number(document.getElementById('amount').value);
    // setAmount(inputValue); 
    console.log("Converted:", convertedAmount);
  }

  return (
    <div className="bg-gray-900 text-gray-400 py-12 min-h-screen flex items-center justify-center">
      {/* Full width container */}
      <div className="w-full px-6">
        <div className="w-full bg-gray-800 rounded-xl shadow-lg p-8 space-y-6">
          {/* Amount Input */}
          <div className="flex flex-row items-center space-x-4">
            <label htmlFor="amount" className="text-sm font-medium text-gray-200 w-1/4 min-w-[100px]">
              Enter the Amount
            </label>
            <input
              type="number"
              id="amount"
              onChange={(e) => setAmount(Number(e.target.value))}
              className="p-3 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition flex-1"
            />
          </div>

          {/* From and To Currency */}
          <div className="flex flex-col md:flex-row md:space-x-4">
            <div className="flex flex-col flex-1">
              <label htmlFor="fromCurrency" className="mb-2 text-sm font-medium text-gray-200">
                From
              </label>
              <select
                id="fromCurrency"
                className="p-3 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition w-full"
                value={from}
                onChange={((event) => setFrom(event.target.value))}
              >
                {options.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center items-center mx-2 md:mx-0 md:mx-4 mt-4 md:mt-0">
              <button
                className="p-3 bg-gray-600 hover:bg-gray-500 rounded-full text-gray-200 transition transform hover:scale-110"
                title="Swap currencies"
                onClick={handleSwap}
              >
                ⇄
              </button>
            </div>

            <div className="flex flex-col flex-1 mt-4 md:mt-0">
              <label htmlFor="toCurrency" className="mb-2 text-sm font-medium text-gray-200">
                To
              </label>
              <select
                id="toCurrency"
                className="p-3 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition w-full"
                value={to}
                onChange={((event) => setTo(event.target.value))}
              >
                {options.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Convert Button */}
          <button
            onClick={handleConvert}
            className="w-full py-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-semibold transition transform hover:scale-105">
            Convert
          </button>

          {/* Converted Amount */}
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4">
            <label htmlFor="convertedAmount" className="mb-2 md:mb-0 text-sm font-medium text-gray-200 md:w-1/4">
              Converted Amount
            </label>
            <input
              type="text"
              value={convertedAmount}
              id="convertedAmount"
              readOnly
              className="p-3 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition w-full md:w-3/4"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Exchange
