document.addEventListener("DOMContentLoaded", () => {

const characters = {
  letters: [
    "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"
  ],
  digits: [
    "0","1","2","3","4","5","6","7","8","9"
  ],
  special: [
    "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=",
    "{","[","}","]",",","|",":",";","<",">",".","?","/"
  ]
};
//Get percentages of each character - from top to bottom. (Percentages out of 1)
const totalChars = characters.letters.length + characters.digits.length + characters.special.length
const letterPerc = characters.letters.length/totalChars     //#1
const specialPerc = characters.special.length/totalChars    //#2
const digitsPerc = characters.digits.length/totalChars      //#3

//Initialize passwords:
let passwords = {
    pass1: "Password 1:",
    pass2: "Password 2:"
}


//Generate a random password!
//List all buttons and inputs.
//Buttons
const generateBtn = document.getElementById("generate-btn");
const charChoiceBtn = document.getElementById("char-choice");

//Inputs
const slider = document.getElementById("slider-range");
//Displays
const sliderDisplay = document.getElementById("slider-display")
const passBtns = document.querySelectorAll(".password-btn");

//Now, all conditionals. We always use letters.
let useSpecial = true;
let useDigits = true;

//Update Initial Displays: ------------------------------------------------------------
//Update Slider Display automatically
slider.oninput = () => {
    sliderDisplay.textContent = `Pass length: ${slider.value}`;
}
updateDisplay();

//Get charChoice ----------------------------------------------------------------------
charChoiceBtn.addEventListener('click', e  => {
    //Toggle between three stages. Assume you start from all digits true.
    if (useSpecial === true && useDigits === true) //If we're using all
    {
        useSpecial = false;
        charChoiceBtn.textContent = "No Special Characters"
        charChoiceBtn.style.color = "#3FAB8B"
    } else if (useSpecial === false && useDigits === true) //If we're using all but Special.
    {
        useDigits = false;
        charChoiceBtn.textContent = "Only Letter Usage"
        charChoiceBtn.style.color = "#EB491C"
    }   else if (useSpecial === false && useDigits === false) //If only using Letters.
    {
        useDigits = true;
        useSpecial = true;
        charChoiceBtn.textContent = "All Characters"
        charChoiceBtn.style.color = "#55F991"
    }//Else on Error - do nothing.
});


//Manipulation of values and displaying: ---------------------------------------------------------------------------------------
//On generate button, get value. With that, change passBtns. Then, do the slider stuff.


generateBtn.addEventListener('click', () => {
    // generateBtn.textContent = "THIS WORKS!"
    generatePassword(); //Generate a password.
    updateDisplay();    //Display it.
})

//Make the passwords copy-able to clipboard - passBtns
let isCopied = false;
passBtns.forEach(element => {   //Add an event listener for each of them.
    element.addEventListener('click', () => {    //Make it copy their text to the clipboard.
        if (isCopied === false){
            navigator.clipboard.writeText(element.textContent) //Might need to use EVENT here - RESEARCH!
            isCopied = true;    //Consider it clicked.
            element.textContent = "Copied"
            setTimeout(() => {  //Show copied for half a second, then allow to copy again and updatedisplay.
                updateDisplay()
                isCopied = false;
            }, 1000) //After a second.
        }

    })
})


//Helper functions

//Password generation
//The entire process:
function generatePassword() {
    //Reset passwords
    passwords.pass1 = ""; //Repeat this slider pick times.
    passwords.pass2 = ""; //Repeat this slider pick times
    //Run for every slider input.
    for (let i = 0; i < slider.value; i++) {
        passwords.pass1 += getRandomChar(); //Repeat this slider pick times.
        passwords.pass2 += getRandomChar(); //Repeat this slider pick times
    }
}

//Random character
function getRandomChar(){ //CHANGE THIS ENTIRE THING.
    let ranNum = Math.random(); //0-1 Random  number.
    //Check for uses.
    if (useSpecial === true && useDigits === true)
    {
        //Now, a third chance to run each.
        if (ranNum < letterPerc)
        {
            return randomChar('letters')
        } else if (ranNum < letterPerc+specialPerc)
        {
            return randomChar('special')
        } else
        {
            return randomChar('digits')
        }
    }else if (useSpecial === false && useDigits === true)
    {
        if (ranNum < letterPerc)
        {
            return randomChar('letters')
        } else
        {
            return randomChar('digits')
        }
    }else {
        return randomChar('letters')
    };
};

// Random Char Picker
function randomChar(key){ //Idk if need to (random *(length-1) +1)  or not. Probably not.
    //Get a random char from our key.
    return characters[key][Math.floor(Math.random() * characters[key].length)];
}



//Slider
//PUT THE SLIDER INPUT HERE LATER!

//Displayer Updaters
//Update Button Display on call
function updateDisplay() {
    passBtns.forEach((e, i) => {
        e.textContent = passwords[`pass${i + 1}`];
    });
}



});



    // let ranNum = Math.floor(Math.random() * characters.length)    //0-1 Random number.
    // if (useSpecial === true && useDigits === true)
    // {
    //     //Make each of them work in a random chance.

    //     //Get a random letter/special/digits, each with 1/3 chance.
    //     if (ranNum < characters.length/3)
    //     {
    //         return randomChar('letters') 
    //     }else if (ranNum < characters.length/3*2)
    //     {
    //         return randomChar('digits') 
    //     }else 
    //     {
    //         return randomChar('special') 
    //     };
    // }else if (useSpecial === false && useDigits === true)
    // {
    //     if (ranNum < characters.length/2)
    //     {
    //         return randomChar('letters') 
    //     }else
    //     {
    //         return randomChar('digits') 
    //     };
    // }else if (useSpecial === false && useDigits === false)
    // {
    //     return randomChar('letters') 
    // }