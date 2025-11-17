document.querySelector("#zip").addEventListener("change", displayCity);
document.querySelector("#state").addEventListener("change", displayCounties);
document.querySelector("#username").addEventListener("change", checkUsername);
document.querySelector("#signupForm").addEventListener("submit", function(event) {validateForm(event)});
document.querySelector("#password").addEventListener("focus", passwordSuggestion);

displayState();

//functions

function passwordSuggestion(){
	let suggestion = document.querySelector("#suggestedPwd");
	suggestion.innerHTML="Use at least 6 characters. For example: f4Gd@1"
	suggestion.style.color="#FF8000";
}


//displaying city from Web API after entering a zip code
async function displayCity(){
	let zipCode=document.querySelector("#zip").value;
	let url=`https://csumb.space/api/cityInfoAPI.php?zip=${zipCode}`;
	let response = await fetch(url);
	let data = await response.json();
	console.log(data);

	if (!data){
		let zipcodeError=document.querySelector("#zipcodeError");
		zipcodeError.innerHTML="Zip code not found";
		zipcodeError.style.color="red";
	} else {
		let zipcodeError=document.querySelector("#zipcodeError");
		zipcodeError.innerHTML="Zip code found!";
		zipcodeError.style.color="green";
	}

	document.querySelector("#city").innerHTML=data.city;
	document.querySelector("#latitude").innerHTML=data.latitude;
	document.querySelector("#longitude").innerHTML=data.longitude;
}

async function displayState(){
	
	let url = `https://csumb.space/api/allStatesAPI.php`;
	let response = await fetch(url);
	let data = await response.json();
	let stateList=document.querySelector("#state");
	stateList.innerHTML="<option> Select State </option>"
	for (let i=0; i < data.length; i++){
		stateList.innerHTML += `<option value="${data[i].usps}"> ${data[i].state} </option>`;
	}
	console.log(data);
	displayCounties();
}

async function displayCounties(){
	const state = document.querySelector("#state").value;
	let url = `https://csumb.space/api/countyListAPI.php?state=${state}`;
	let response = await fetch(url);
	let data = await response.json();
	let countyList=document.querySelector("#county");
	countyList.innerHTML="<option> Select County </option>"
	for (let i=0; i < data.length; i++){
		countyList.innerHTML += `<option> ${data[i].county} </option>`;
	}
}

//checking whether the username is available
async function checkUsername() {
	let username = document.querySelector("#username").value;
	let url = `https://csumb.space/api/usernamesAPI.php?username=${username}`;
	let response=await fetch(url);
	let data=await response.json();
	let usernameError=document.querySelector("#usernameError");
	if (data.available){
		usernameError.innerHTML="Username available!";
		usernameError.style.color="green";
	}
	else {
		usernameError.innerHTML="Username taken";
		usernameError.style.color="red";
	}
}

//Validating form data
function validateForm(e){

	let isValid=true;
	let fName=document.querySelector("#fName").value;
	let lName=document.querySelector("#lName").value;
	let gender=document.querySelector("input[name='gender']:checked");
	let zipValue = document.querySelector("#zip").value.trim();
	let zipcodeErrorText=document.querySelector("#zipcodeError").textContent;
	let stateValue = document.querySelector("#state").value;
	let countyValue = document.querySelector("#county").value;
	let username=document.querySelector("#username").value;
	let password=document.querySelector("#password").value;
	let retypedPassword=document.querySelector("#retypedPassword").value;

	if (fName.length==0){
		document.querySelector("#fNameError").innerHTML="First Name Required!";
		document.querySelector("#fNameError").style.color="red";
		isValid=false;
	} else {
		document.querySelector("#fNameError").innerHTML="";
	}

	if (lName.length==0){
		document.querySelector("#lNameError").innerHTML="Last Name Required!";
		document.querySelector("#lNameError").style.color="red";
		isValid=false;
	} else {
		document.querySelector("#lNameError").innerHTML="";
	}

	if (!gender){
		document.querySelector("#genderError").innerHTML="Gender required!";
		document.querySelector("#genderError").style.color="red";
		isValid=false;
	 	} else {
		document.querySelector("#genderError").innerHTML="";
		}

	if (zipValue == ""){
		document.querySelector("#zipcodeError").innerHTML="Enter zipcode!";
		document.querySelector("#zipcodeError").style.color="red";
		isValid=false;
	} 

	if (zipcodeErrorText == "Zip code not found"){
		document.querySelector("#zipcodeError").innerHTML="Zip code not found";
		document.querySelector("#zipcodeError").style.color="red";
		isValid=false;
	}

	if (stateValue == "Select State") {
		document.querySelector("#stateError").textContent = "Select a state!"
		document.querySelector("#stateError").style.color="red";
		isValid=false;
	} else {
		document.querySelector("#stateError").textContent = ""
	}

	if (countyValue == "Select County" || countyValue == "") {
		document.querySelector("#countyError").textContent = "Select a county!"
		document.querySelector("#countyError").style.color="red";
		isValid=false;
	} else {
		document.querySelector("#countyError").textContent = ""
	}

	if (!username){
		document.querySelector("#usernameError").innerHTML="Username Required!";
		document.querySelector("#usernameError").style.color="red";
		isValid=false;
	}

	if (password.length < 6){
		document.querySelector("#passwordError").innerHTML="Password must be at least 6 characters!";
		document.querySelector("#passwordError").style.color="red";
		isValid=false;
	}

	if (password != retypedPassword){
		document.querySelector("#passwordError").innerHTML="retyped password must match!"
		document.querySelector("#passwordError").style.color="red";
		isValid=false;
	}

	if (password == retypedPassword && password.length >= 6){
		document.querySelector("#passwordError").innerHTML="passwords match!"
		document.querySelector("#passwordError").style.color="green";
	}

	if (!isValid){
		e.preventDefault();
	}
}

				// <option> Select One </option>
				// <option value="ca"> California </option>
				// <option value="ny"> New York </option>
				// <option value="tx"> Texas </option>