const API="http://localhost:5500/api";



async function post(url,data){


let response=
await fetch(API+url,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(data)

});


return response.json();

}



async function register(data){

return post(
"/auth/register",
data
);

}



async function login(data){

return post(
"/auth/login",
data
);

}



async function saveBooking(data){

return post(
"/bookings",
data
);

}



async function saveBuilder(data){

return post(
"/builder",
data
);

}



window.api={

register,

login,

saveBooking,

saveBuilder

};