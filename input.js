// номер проекции
function calculProjNum() {
	for (i = 1; i < 14; i++) {
		if (document.getElementById("proj_" + i).checked === true) { return i }
	}
}
// массивы широт и долгот
function lafiFromIntervals(str) {
	const args = [];
	args[0] = Number(document.getElementById("lon1").value);
	args[1] = Number(document.getElementById("lon2").value);
	args[2] = Number(document.getElementById("dlon").value);
	if (args[2] < 1) { p2 = 1 / args[2] }
	else { p2 = 1 }
	args[3] = Number(document.getElementById("lat1").value);
	args[4] = Number(document.getElementById("lat2").value);
	args[5] = Number(document.getElementById("dlat").value);
	if (args[5] < 1) { p5 = 1 / args[5] }
	else { p5 = 1 }
	const massiv = [];
	if (str == "lon") {
		for (i = p2 * args[0]; i <= p2 * args[1]; i += p2 * args[2]) {
			for (j = p5 * args[3]; j <= p5 * args[4]; j += p5 * args[5]) { massiv.push(i / p2) }
		}
	} else {
		for (i = p2 * args[0]; i <= p2 * args[1]; i += p2 * args[2]) {
			for (j = p5 * args[3]; j <= p5 * args[4]; j += p5 * args[5]) { massiv.push(j / p5) }
		}
	}
	return massiv;
}
function lafiFromText(str) {
	if (str == "lat") {
		return document.getElementById("lat_text").value.replace(/,/g, ".").split(" ");
	} else {
		return document.getElementById("lon_text").value.replace(/,/g, ".").split(" ");
	}
}
function readTextFile() {
	var file = document.getElementById("file1").files[0];
	var reader = new FileReader();
	reader.readAsText(file);
	reader.onload = function() {
		textFileCols(reader.result);
	};
}
function textFileCols(txt) {
	inputFile = txt;
	var cont = "";
	delim = document.getElementById("delim").value;
	for (i = 0; i < inputFile.split("\n")[0].split(delim).length; i++) {
		cont += '<option value = "' + i + '">';
		cont += inputFile.split("\n")[0].split(delim)[i];
		cont += "</option>";
	}
	if (rev.value == "1") {
		document.getElementById("latTextFile").innerHTML = "Широты (в °) из столбца ";
		document.getElementById("lonTextFile").innerHTML = "Долготы (в °) из столбца ";
	} else {
		document.getElementById("latTextFile").innerHTML = "y<sub>proj</sub> из столбца ";
		document.getElementById("lonTextFile").innerHTML = "x<sub>proj</sub> из столбца ";
	}
	document.getElementById("latTextFile").innerHTML += '<select id = "colLat">' + cont + '</select>';
	document.getElementById("lonTextFile").innerHTML += '<select id = "colLon">' + cont + '</select>';
}
function lafiFromTextFile(str) {
	const massiv = [];
	var righe = inputFile.split("\n");
	var col = Number(document.getElementById("colL" + str[1] + str[2]).value);
	for (i = 0; i < righe.length - 1; i++) {
		if (righe[i + 1] != "") {
			massiv[i] = Number(righe[i + 1].split(delim)[col].replace(",", "."));
		}
	}
	return massiv;
}