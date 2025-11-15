const BASE_URL = "https://api.coingecko.com/api/v3";
const API_KEY = "CG-AhMMa4X7repB5djnVDpfHmD9";

const getCoinList = (page, currency) =>
  `${BASE_URL}/coins/markets?vs_currency=${currency}&ids=bitcoin&names=Bitcoin&symbols=btc&category=layer-1&price_change_percentage=1h&per_page=20&page=${page}&x-cg-demo-api-key:${API_KEY}`;

const searchCoin = (query) =>
  `${BASE_URL}/search?query=${query}&x-cg-demo-api-key:${API_KEY}`;

const marketChart = (coin) =>
  `${BASE_URL}/coins/${coin}/market_chart/?vs_currency=usd&days=7`;

export { getCoinList, searchCoin, marketChart };
