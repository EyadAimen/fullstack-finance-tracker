type props = {
  value: string,
  setValue: Function
}

function CurrencySelection({ value, setValue }: props) {
    return (
    <div className="inputContainer">
        <label className="text">Currency</label>
        <select className="inputField" id="currency" name="currency" value={value} onChange={(e)=>{setValue(e.target.value)}}>
          <option className="text" value="" disabled >Select Currency</option>

          <optgroup label="Popular">
            <option value="USD">USD — US Dollar</option>
            <option value="EUR">EUR — Euro</option>
            <option value="GBP">GBP — British Pound</option>
            <option value="JPY">JPY — Japanese Yen</option>
            <option value="SAR">SAR — Saudi Riyal</option>
            <option value="AED">AED — UAE Dirham</option>
          </optgroup>

          <optgroup label="Americas">
            <option value="CAD">CAD — Canadian Dollar</option>
            <option value="MXN">MXN — Mexican Peso</option>
            <option value="BRL">BRL — Brazilian Real</option>
            <option value="ARS">ARS — Argentine Peso</option>
            <option value="CLP">CLP — Chilean Peso</option>
            <option value="COP">COP — Colombian Peso</option>
            <option value="PEN">PEN — Peruvian Sol</option>
          </optgroup>

          <optgroup label="Europe">
            <option value="CHF">CHF — Swiss Franc</option>
            <option value="SEK">SEK — Swedish Krona</option>
            <option value="NOK">NOK — Norwegian Krone</option>
            <option value="DKK">DKK — Danish Krone</option>
            <option value="PLN">PLN — Polish Złoty</option>
            <option value="CZK">CZK — Czech Koruna</option>
            <option value="HUF">HUF — Hungarian Forint</option>
            <option value="RON">RON — Romanian Leu</option>
            <option value="RSD">RSD — Serbian Dinar</option>
            <option value="TRY">TRY — Turkish Lira</option>
            <option value="UAH">UAH — Ukrainian Hryvnia</option>
            <option value="RUB">RUB — Russian Ruble</option>
            <option value="ILS">ILS — Israeli Shekel</option>
          </optgroup>

          <optgroup label="Middle East & Africa">
            <option value="KWD">KWD — Kuwaiti Dinar</option>
            <option value="QAR">QAR — Qatari Riyal</option>
            <option value="BHD">BHD — Bahraini Dinar</option>
            <option value="OMR">OMR — Omani Rial</option>
            <option value="EGP">EGP — Egyptian Pound</option>
            <option value="MAD">MAD — Moroccan Dirham</option>
            <option value="TND">TND — Tunisian Dinar</option>
            <option value="ZAR">ZAR — South African Rand</option>
            <option value="KES">KES — Kenyan Shilling</option>
            <option value="GHS">GHS — Ghanaian Cedi</option>
            <option value="NGN">NGN — Nigerian Naira</option>
            <option value="XOF">XOF — West African CFA Franc</option>
            <option value="XAF">XAF — Central African CFA Franc</option>
          </optgroup>

          <optgroup label="Asia & Pacific">
            <option value="CNY">CNY — Chinese Yuan</option>
            <option value="HKD">HKD — Hong Kong Dollar</option>
            <option value="TWD">TWD — New Taiwan Dollar</option>
            <option value="KRW">KRW — South Korean Won</option>
            <option value="INR">INR — Indian Rupee</option>
            <option value="PKR">PKR — Pakistani Rupee</option>
            <option value="BDT">BDT — Bangladeshi Taka</option>
            <option value="IDR">IDR — Indonesian Rupiah</option>
            <option value="MYR">MYR — Malaysian Ringgit</option>
            <option value="SGD">SGD — Singapore Dollar</option>
            <option value="THB">THB — Thai Baht</option>
            <option value="VND">VND — Vietnamese Đồng</option>
            <option value="PHP">PHP — Philippine Peso</option>
            <option value="AUD">AUD — Australian Dollar</option>
            <option value="NZD">NZD — New Zealand Dollar</option>
          </optgroup>

          <optgroup label="Oceans & Territories">
            <option value="XPF">XPF — CFP Franc</option>
          </optgroup>
        </select>
    </div>

    );
}


export default CurrencySelection;