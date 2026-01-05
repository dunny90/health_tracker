function addWeightEntry() {

    // Retrieve input values from HTML form elements
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const weight = document.getElementById('weight').value;
    const unit = document.getElementById('weight_unit').value;
    const body_fat = document.getElementById('body_fat').value;
    const body_water = document.getElementById('body_water').value;
    const bone_mass = document.getElementById('bone_mass').value;

    // Insert a new row into the weight data table
    const table = document.getElementById('weight-data-table');
    const newRow = table.insertRow(1);

    const dateCell = newRow.insertCell(0);
    const timeCell = newRow.insertCell(1);
    const weightCell = newRow.insertCell(2);
    const unitCell = newRow.insertCell(3);
    const bodyFatCell = newRow.insertCell(4);
    const bodyWaterCell = newRow.insertCell(5);
    const boneMassCell = newRow.insertCell(6);

    // Populate the new row with input values
    dateCell.innerHTML = date;
    timeCell.innerHTML = time;
    weightCell.innerHTML = weight;
    unitCell.innerHTML = unit;
    bodyFatCell.innerHTML = body_fat;
    bodyWaterCell.innerHTML = body_water;
    boneMassCell.innerHTML = bone_mass;

}

function loadWeightData() {

    fetch('../private/weight_db.json')
        .then(response => {
            if(!response.ok) {
                throw new Error("HTTP error " + response.status)
            }
            return response.json();
        }).then(data => {

            let newRowCounter = 1;

            for(let i = 0; i < data.weights.length; i++) {

                const table = document.getElementById('weight-data-table');

                // Retrieve data from JSON
                const newRow = table.insertRow(newRowCounter);

                const dateCell = newRow.insertCell(0);
                const timeCell = newRow.insertCell(1);
                const weightCell = newRow.insertCell(2);
                const unitCell = newRow.insertCell(3);
                const bodyFatCell = newRow.insertCell(4);
                const bodyWaterCell = newRow.insertCell(5);
                const boneMassCell = newRow.insertCell(6);

                // Populate the new row with input values
                dateCell.innerHTML = data.weights[i].date;
                timeCell.innerHTML = data.weights[i].time;
                weightCell.innerHTML = data.weights[i].weight;
                unitCell.innerHTML = data.weights[i].unit;
                bodyFatCell.innerHTML = data.weights[i].body_fat;
                bodyWaterCell.innerHTML = data.weights[i].body_water;
                boneMassCell.innerHTML = data.weights[i].bone_mass;

                newRowCounter++;

            }

        }).catch(err => {
            console.error("Fetch error: " + err.message);
        });

}