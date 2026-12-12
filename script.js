let url="https://api.weatherapi.com/v1/current.json?key=9df105d5afcc4ff6a5f153917260912";
const [sbtn1,sbtn2,sbtn3]=document.querySelectorAll(".side-btn");
const [searchInput,searchbtn]=document.querySelector(".search-city").children;
const weather_header_dateP=document.querySelector(".weather-header-date").children[1];
const currlocations=document.querySelector(".current-location").children[1].children;
const currtemperature=document.querySelector(".current-weather h1");
const conditions=document.querySelector(".current-temperature").children;
const currentWind=document.querySelector(".current-w").children;
const details_Items=document.querySelectorAll(".details-item");
const wsun_info=document.querySelector(".wsun-info ").children;
function showloading(){
    searchbtn.disabled=true;
    searchbtn.textContent='....';
    currlocations[0].textContent='loading...';
    
}
function showError(error){
    currlocations[0].textContent='!Error';
    currlocations[1].textContent=error;
}
async function getData(city) {
    try {
        showloading();
        const response=await fetch(`${url}&q=${city}`);
        
        const data=await response.json();
        
        if(!response.ok){
                throw new Error(data.error?.message || "something went  wrong ");
        }
        showData(data);
    } catch (error) {
        showError(error);
        console.log('error',error);
    }
    finally{
        searchbtn.disabled=false;
        searchbtn.textContent="🔍";
    }
}
function showData(data){
    currlocations[0].textContent=data.location.name;
    currlocations[1].textContent=`${data.location.region} ${data.location.country}`
    currtemperature.textContent=`${data.current.temp_c} °C` ;
    conditions[0].innerHTML=`<img 
            src="https:${data.current.condition.icon}"
            alt="${data.current.condition.text}"
            width="40px"
        >
    `;
    conditions[1].textContent=data.current.condition.text;
    currentWind[1].textContent=`Feels likes ${data.current.feelslike_c} °C`;
    
    details_Items[0].children[2].textContent=`${data.current.humidity}%`;
    details_Items[1].children[2].textContent=`${data.current.wind_kph} km/h`;
    details_Items[2].children[2].textContent=`${data.current.pressure_mb} mb`;
    details_Items[3].children[2].textContent=`${data.current.vis_km} km`;
    details_Items[4].children[2].textContent=`${data.current.cloud}%`;
    details_Items[5].children[2].textContent=`${data.current.uv}`;
    
    wsun_info[0].textContent=`Last Updated ${data.current.last_updated}`
}
searchbtn.addEventListener("click",()=>{
    const city=searchInput.value.trim();
    if(city==""){
        alert("Please enter a city name!");
        return;
    }
    getData(city);
    
});
searchInput.addEventListener('keydown',(e)=>{
    if(e.key=='Enter') searchbtn.click();
    
})
getData("India");
