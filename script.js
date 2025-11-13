const input = document.getElementById("user-input");
const result = document.getElementById("results-div");
const clearBtn = document.getElementById("clear-btn");
const checkBtn = document.getElementById("check-btn");
const regex = /^\s*1?[\s-]*(?:\(\d{3}\)|\d{3})[\s-]*\d{3}[\s-]*\d{4}\s*$/;

checkBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const phoneNumber = document.createElement("p");

    if(input.value === ""){
        alert("Please provide a phone number");
        return;
    }

    if(!regex.test(input.value)){
        phoneNumber.textContent = `Invalid US number: ${input.value}`;
        result.appendChild(phoneNumber);
        input.focus();
        return;
    }

    const digits = input.value.replace(/\D/g, "");

    if(digits.length === 10){
        phoneNumber.textContent = `Valid US number: ${input.value}`;
        result.appendChild(phoneNumber);
        return;
    }else if(digits.length === 11 && digits.startsWith("1")){
        phoneNumber.textContent = `Valid US number: ${input.value}`;
        result.appendChild(phoneNumber);
        return;
    }else {
        phoneNumber.textContent = `Invalid US number: ${input.value}`;
        result.appendChild(phoneNumber);
        input.focus();
        return;
    }
})

clearBtn.addEventListener("click", () => {
    input.value = "";
    result.innerHTML = "";
    input.focus();
});


// 1 555-555-5555 
// 1 (555) 555-5555 
// 1(555)555-5555 
// 1 555 555 5555 
// 5555555555 
// 555-555-5555 
// (555)555-5555