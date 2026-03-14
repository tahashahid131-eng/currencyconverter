import { useState } from "react";
import "./App.css";
import { InputBox } from "./components";
import usecurrencyinfo from "./hooks/usecurrencyinfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setfrom] = useState("usd");
  const [to, setTo] = useState("pkr");
  const [convertedAmount, setconvertedAmount] = useState(0);

  const currencyinfo = usecurrencyinfo(from);
  const options = Object.keys(currencyinfo);

  const swap = () => {
    setfrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setconvertedAmount(amount);
  };

  const convert = () => {
    if (!currencyinfo[to]) return;
    setconvertedAmount(amount * currencyinfo[to]);
  };

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg')",
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              selectCurrency={from}
              onCurrencychange={(currency) => setfrom(currency)}
              onAmountchange={(amount) => setAmount(amount)}
            />

            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                onClick={swap}
              >
                swap
              </button>
            </div>

            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={options}
              selectCurrency={to}
              onCurrencychange={(currency) => setTo(currency)}
              amountDisable
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
