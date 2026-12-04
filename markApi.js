const url = 'https://www.quoterism.com/api/quotes/random';
const apiKey = 'qtr_BW9am84SgzlhRDpPmbCXWt3CpPiSyNgD';
export async function getQuote(){
    let response;
    try{
        response = await fetch(url, {headers:{"X-API-Key": apiKey}})
        if(!response.ok){
            throw new Error('Failed to fetch data');
        }
    }
    catch(error){
        console.log('Fetch error: ', error.message);
    }
    const quote = await response.json();
    return quote.text;
}

//console.log(await getQuote());//needs await on the caller side because its an async function