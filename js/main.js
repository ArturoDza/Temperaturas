function convertir() {
    
    let tempIngresada = document.getElementById("temp").value;

    
    let temperatura = parseFloat(tempIngresada);

    
    if (isNaN(temperatura)) {
        console.log("Error: debes ingresar un número.");
        return; 
    }//if


   
    let fahrenheit = (temperatura * 9/5) + 32;
    let kelvin = temperatura + 273.15;

    
    console.log(`Grados Kelvin: ${kelvin}`);
    console.log(`Grados Fahrenheit: ${fahrenheit}`);
}//funcion convertir