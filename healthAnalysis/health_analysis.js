/*

    addPatientButton: El botón utilizado para agregar datos de pacientes
    report: El elemento HTML donde verás los informes de análisis mostrados
    btnSearch: El nombre de la variable del botón que muestra los resultados de búsqueda al hacer clic
    También se crea un array vacío llamado patients para almacenar los datos de los pacientes recolectados.
*/

const addPatientButton = document.getElementById("addPatient");
const report = document.getElementById("report");
const btnSearch = document.getElementById('btnSearch');
const patients = [];

/*
Incluye el código dado a continuación, que tiene la función addPatient(). Esta función captura los datos 
ingresados por el usuario desde los elementos del formulario HTML: nombre, género, edad y condición médica. Asegura que todos los campos tengan entradas válidas.

Esta función recupera los detalles del paciente en el formulario, tales como nombre, género, edad y condición. Por ejemplo, la variable name se define como
const name = document.getElementById("name").value;

Además,

    agrega los detalles del paciente al array patients[], que almacena todos los datos de pacientes ingresados utilizando el método push()
    restablece los campos del formulario utilizando el método resetForm() para limpiar los campos de entrada para la próxima entrada
    activa el método generateReport() para actualizar y mostrar el informe de análisis basado en los datos del paciente recién agregado
*/
function addPatient() {
    const name = document.getElementById("name").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const age = document.getElementById("age").value;
    const condition = document.getElementById("condition").value;

    if (name && gender && age && condition) {
        patients.push({ name, gender: gender.value, age, condition });
        resetForm();
        generateReport();
    }
}

/*
Crea una función llamada resetForm(). Esta función borra los valores de los campos de nombre, género, edad y condición en el formulario HTML al establecerlos como cadenas vacías o desmarcados para los botones de opción, restableciendo efectivamente el formulario a su estado inicial. Así, está listo para la entrada de nuevos datos.

Incluye este código después de la función addPatient().
*/
function resetForm() {
    document.getElementById("name").value = "";
    document.querySelector('input[name="gender"]:checked').checked = false;
    document.getElementById("age").value = "";
    document.getElementById("condition").value = "";
}


/*
Si anteriormente cerraste la sesión después de ingresar al Entorno de Red de Habilidades, debes clonar tu repositorio de GitHub para este proyecto. De lo contrario, continúa con el entorno en el que ya estás trabajando.

    Crea una función llamada generateReport() para generar informes. Incluye el código después de la función de formulario resetForm().

    Esta función generateReport() calcula y construye un informe de análisis basado en los datos de pacientes recopilados almacenados en el arreglo patients[]. Aquí hay un desglose:

    Inicialización:
        numPatients Representa el total de pacientes almacenados en el arreglo patients[]
        conditionsCount Una estructura de datos (objeto) que inicializa contadores para condiciones médicas específicas (Diabetes, Tiroides, Presión Arterial Alta), inicialmente configurados en cero.
        genderConditionsCount Un objeto anidado con contadores de condiciones específicas por género (masculino y femenino) para cada condición médica, también inicializados en cero para cada condición.
    Bucle de procesamiento de datos:
        Itera a través del arreglo patients[]: Utiliza un bucle for…of para iterar a través de los datos de cada paciente dentro del arreglo patients[].
        Incrementar conteos de condiciones: Incrementa el conteo para la condición médica específica de cada paciente en el objeto conditionsCount.
        Actualización de conteos de condiciones por género: Aumenta el conteo de cada condición médica dentro de la categoría de género respectiva en el objeto genderConditionsCount basado en el género y la condición del paciente.
    Actualización de HTML:
        Actualizar elemento del informe: Actualiza dinámicamente el contenido HTML dentro del elemento report designado.
        Mostrar total de pacientes: Muestra el número total de pacientes.
        Desglose de condiciones: Enumera los conteos para cada condición médica en el objeto conditionsCount.
        Mostrar condiciones por género: Ilustra los conteos de cada condición categorizados por género en el objeto genderConditionsCount, mostrando la distribución de condiciones entre hombres y mujeres por separado.
    Listener de eventos:
        Ahora, necesitas configurar el listener de eventos usando addPatientButton.addEventListener("click", addPatient) para agregar detalles del paciente cuando el usuario haga clic en el botón Agregar Paciente.

*/
function generateReport() {
    const numPatients = patients.length;
    const conditionsCount = {
        Diabetes: 0,
        Thyroid: 0,
        "High Blood Pressure": 0,
    };
    const genderConditionsCount = {
        Male: {
            Diabetes: 0,
            Thyroid: 0,
            "High Blood Pressure": 0,
        },
        Female: {
            Diabetes: 0,
            Thyroid: 0,
            "High Blood Pressure": 0,
        },
    };

    for (const patient of patients) {
        conditionsCount[patient.condition]++;
        genderConditionsCount[patient.gender][patient.condition]++;
    }

    report.innerHTML = `Number of patients: ${numPatients}<br><br>`;
    report.innerHTML += `Conditions Breakdown:<br>`;
    for (const condition in conditionsCount) {
        report.innerHTML += `${condition}: ${conditionsCount[condition]}<br>`;
    }

    report.innerHTML += `<br>Gender-Based Conditions:<br>`;
    for (const gender in genderConditionsCount) {
        report.innerHTML += `${gender}:<br>`;
        for (const condition in genderConditionsCount[gender]) {
            report.innerHTML += `&nbsp;&nbsp;${condition}: ${genderConditionsCount[gender][condition]}<br>`;
        }
    }
}

addPatientButton.addEventListener("click", addPatient);

/*
Esta función de JavaScript searchCondition() está diseñada para funcionar dentro de una página web para recuperar información 
sobre condiciones de salud basada en la entrada del usuario. Incluye el código a continuación después de la función resetForm() de la tarea anterior en tu archivo de JavaScript.

Esta función obtiene los datos de la condición de salud del archivo health.json y busca una condición que coincida con la entrada del usuario. Luego, muestra los detalles de la condición o un mensaje de error en un elemento HTML designado (resultDiv).

El código anterior incluye:

    const input = document.getElementById('conditionInput').value.toLowerCase(); Esto recupera el valor ingresado en el campo de entrada con el ID conditionInput. Convierte el texto ingresado a minúsculas para asegurar una comparación que no distinga entre mayúsculas y minúsculas.

    const resultDiv = document.getElementById('result'); resultDiv.innerHTML = ''; Esto recupera el elemento HTML con el ID ‘result’. Limpia cualquier contenido previo dentro de este elemento HTML.

    fetch('health.json') Este método de API inicia una solicitud de recuperación al archivo llamado ‘health.json’. Se asume que hay un archivo JSON llamado ‘health.json’ en el mismo directorio que el archivo HTML.

    .then(response => response.json()) Convierte la respuesta recuperada en formato JSON.

    .then(data => { / ... / }) Esto maneja los datos JSON recuperados. Busca una condición de salud que coincida con la entrada del usuario.

    const condition = data.conditions.find(item => item.name.toLowerCase() === input); Esto busca dentro de los datos JSON una condición de salud cuyo nombre coincida con la entrada ingresada.

    if (condition) { / ... / } else { / ... / } Este código verifica si hay una condición coincidente. Si se encuentra, construye contenido HTML para mostrar detalles sobre la condición (nombre, síntomas, prevención, tratamiento) dentro del resultDiv. Si el sistema no puede encontrar una condición coincidente, muestra un mensaje de ‘Condición no encontrada’ dentro del resultDiv.

    .catch(error => { / ... / }) Esto maneja cualquier error que pueda ocurrir durante la solicitud de recuperación o el procesamiento de datos. Si ocurre un error, lo registra en la consola y muestra un mensaje de error dentro del resultDiv.

    Supongamos que has ingresado Tiroides en la barra de búsqueda. Después de hacer clic en el botón de búsqueda, mostrará la información proporcionada de health_analysis.json.
*/

function searchCondition() {
    const input = document.getElementById('conditionInput').value.toLowerCase();
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '';

    fetch('health_analysis.json')
        .then(response => response.json())
        .then(data => {
            const condition = data.conditions.find(item => item.name.toLowerCase() === input);

            if (condition) {
                const symptoms = condition.symptoms.join(', ');
                const prevention = condition.prevention.join(', ');
                const treatment = condition.treatment;

                resultDiv.innerHTML += `<h2>${condition.name}</h2>`;
                resultDiv.innerHTML += `<img src="${condition.imagesrc}" alt="hjh">`;

                resultDiv.innerHTML += `<p><strong>Symptoms:</strong> ${symptoms}</p>`;
                resultDiv.innerHTML += `<p><strong>Prevention:</strong> ${prevention}</p>`;
                resultDiv.innerHTML += `<p><strong>Treatment:</strong> ${treatment}</p>`;
            } else {
                resultDiv.innerHTML = 'Condition not found.';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            resultDiv.innerHTML = 'An error occurred while fetching data.';
        });
}
btnSearch.addEventListener('click', searchCondition);

