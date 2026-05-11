// включение показателей искажений
function addVals(checked) {
	var vals = document.getElementById("vals_table").getElementsByTagName("input");
	if (checked == true) {
		for (var val of vals) {
			if (val.id != "vals" && val.id != "cp-qgis") { val.disabled = false }
		}
	} else {
		for (var val of vals) {
			if (val.id != "vals" && val.id != "cp-qgis") { val.disabled = true }
		}
	}
}
// переключение способов ввода координат
function showInputCoords(value) {
	if (value == "1") {
		document.getElementById("input2").style.display = "none";
		document.getElementById("input1").style.display = "block";
		document.getElementById("input3").style.display = "none";
	} else if (value == "2") {
		document.getElementById("input1").style.display = "none";
		document.getElementById("input2").style.display = "block";
		document.getElementById("input3").style.display = "none";
	} else {
		document.getElementById("input1").style.display = "none";
		document.getElementById("input2").style.display = "none";
		document.getElementById("input3").style.display = "block";
	}
}
function showInputType(value) {
	document.getElementById("outputCoords").value = value;
	changeLabels(value);
}
function showOutputType(value) {
	rev.value = value;
	changeLabels(value);
}
function changeDecimDelim(value) {
	if (value == ",") { document.getElementById("decim_delim").value = "." }
}
function changeOutDelim(value) {
	if (value == ",") { document.getElementById("out_delim").value = ";" }
}
function setDelimsQGIS(checked) {
	if (checked) {
		document.getElementById("out_delim").value = ",";
		document.getElementById("decim_delim").value = ".";
		document.getElementById("out_delim").disabled = true;
		document.getElementById("decim_delim").disabled = true;
	} else {
		document.getElementById("out_delim").disabled = false;
		document.getElementById("decim_delim").disabled = false;
	}
}
function changeLabels(value) {
	if (value == "1") {
		document.getElementById("lat_label").innerHTML = "Широты (в °)";
		document.getElementById("lon_label").innerHTML = "Долготы (в °)";
		document.getElementById("lat_text_label").innerHTML = "Широты (в °)";
		document.getElementById("lon_text_label").innerHTML = "Долготы (в °)";
		if (document.getElementById("latTextFile").innerHTML != "") {
			var latf = document.getElementById("latTextFile");
			latf.innerHTML = latf.innerHTML.replace("y<sub>proj</sub>", "Широты (в °)");
			var lonf = document.getElementById("lonTextFile");
			lonf.innerHTML = lonf.innerHTML.replace("x<sub>proj</sub>", "Долготы (в °)");
		}
		document.getElementById("lon2").value = 90;
		document.getElementById("lat2").value = 90;
		document.getElementById("dlon").value = 10;
		document.getElementById("dlat").value = 10;
		document.getElementById("lon_text").value = "70";
		document.getElementById("lat_text").value = "0";
	} else {
		document.getElementById("lat_label").innerHTML = "y<sub>proj</sub>";
		document.getElementById("lon_label").innerHTML = "x<sub>proj</sub>";
		document.getElementById("lat_text_label").innerHTML = "y<sub>proj</sub>";
		document.getElementById("lon_text_label").innerHTML = "x<sub>proj</sub>";
		if (document.getElementById("latTextFile").innerHTML != "") {
			var latf = document.getElementById("latTextFile");
			latf.innerHTML = latf.innerHTML.replace("Широты (в °)", "y<sub>proj</sub>");
			var lonf = document.getElementById("lonTextFile");
			lonf.innerHTML = lonf.innerHTML.replace("Долготы (в °)", "x<sub>proj</sub>");
		}
		document.getElementById("lon2").value = 9000;
		document.getElementById("lat2").value = 9000;
		document.getElementById("dlon").value = 1000;
		document.getElementById("dlat").value = 1000;
		document.getElementById("lon_text").value = "5057.291";
		document.getElementById("lat_text").value = "-4243.571";
	}
}
// выбор небесного тела
function showSemiAxes(value) {
	document.getElementById("a").value = bs[Number(value)].a;
	document.getElementById("b").value = bs[Number(value)].b;
	document.getElementById("c").value = bs[Number(value)].c;
}
// переключение параметров проекции
function showProjParams() {
	if (calculProjNum() % 3 == 1 && calculProjNum() != 13) {
		document.getElementById("param2").className = "dev";
		document.getElementById("param1").className = "";
	} else if (calculProjNum() % 3 == 0) {
		document.getElementById("param1").className = "dev";
		document.getElementById("param2").className = "";
	} else {
		document.getElementById("param1").className = "dev";
		document.getElementById("param2").className = "dev";
	}
}
function onLoadParams() {
	bs[0] = {name: "Произвольное", a: 10000, b: 8000, c: 6000};
	bs[1] = {name: "Спутник Марса Фобос", a: 13000, b: 11400, c: 9100};
	bs[2] = {name: "Спутник Сатурна Гиперион (эллипсоид КЛИВТ)", a: 177600, b: 128500, c: 105600};
	bs[3] = {name: "Астероид 433 Эрос", a: 17000, b: 5500, c: 5500};
	bs[4] = {name: "Спутник Сатурна Эгеон" , a: 700, b: 250, c: 200};
	bs[5] = {name: "Астероид 243 Ида" , a: 26800, b: 12000, c: 7600};
	bs[6] = {name: "Астероид 4179 Таутатис" , a: 2130, b: 1015, c: 850};
	bs[7] = {name: "Астероид 25143 Итокава" , a: 268, b: 147, c: 104};
	bs[8] = {name: "Спутник Сатурна Калипсо" , a: 15300, b: 9300, c: 6300};
	bs[9] = {name: "Спутник Сатурна Прометей" , a: 68200, b: 41600, c: 28200};
	bs[10] = {name: "Астероид 951 Гаспра" , a: 9100, b: 5200, c: 4400};
	bs[11] = {name: "Спутник Юпитера Амальтея" , a: 125000, b: 73000, c: 64000};
	bs[12] = {name: "Комета Чуримова-Герасименко" , a: 2400, b: 1550, c: 1200};
	bs[13] = {name: "Спутник Юпитера Метида" , a: 30000, b: 20000, c: 17000};
	bs[14] = {name: "Комета Вильда 2" , a: 2700, b: 1900, c: 1500};
	bs[15] = {name: "Спутник Сатурна Мефона" , a: 1940, b: 1290, c: 1210};
	bs[16] = {name: "Спутник Сатурна Телесто" , a: 16300, b: 11800, c: 9800};
	bs[17] = {name: "Спутник Сатурна Паллена" , a: 2880, b: 2080, c: 1800};
	bs[18] = {name: "Спутник Сатурна Атлас" , a: 20500, b: 17800, c: 9400};
	bs[19] = {name: "Спутник Сатурна Пандора" , a: 52200, b: 40800, c: 31500};
	bs[20] = {name: "Астероид 253 Матильда" , a: 33000, b: 24000, c: 23000};
	bs[21] = {name: "Спутник Марса Деймос" , a: 7800, b: 6000, c: 5100};
	bs[22] = {name: "Спутник Сатурна Полидевк" , a: 1500, b: 1200, c: 1000};
	bs[23] = {name: "Астероид 2867 Штейнс" , a: 3240, b: 2730, c: 2040};
	bs[24] = {name: "Спутник Сатурна Елена" , a: 22500, b: 19600, c: 13300};
	bs[25] = {name: "Спутник Юпитера Адрастея" , a: 10000, b: 8000, c: 7000};
	bs[26] = {name: "Астероид 16 Психея" , a: 139500, b: 116000, c: 94500};
	bs[27] = {name: "Астероид 511 Давида" , a: 180000, b: 147000, c: 127000};
	bs[28] = {name: "Спутник Сатурна Пан" , a: 17200, b: 15400, c: 10400};
	bs[29] = {name: "Астероид 52 Европа" , a: 189500, b: 165000, c: 124500};
	bs[30] = {name: "Астероид 21 Лютеция" , a: 62000, b: 50500, c: 46500};
	bs[31] = {name: "Спутник Юпитера Фива" , a: 58000, b: 49000, c: 42000};
	bs[32] = {name: "Спутник Сатурна Дафнис" , a: 4600, b: 4500, c: 2800};
	bs[33] = {name: "Спутник Сатурна Янус" , a: 101700, b: 93000, c: 76300};
	bs[34] = {name: "Спутник Сатурна Эпиметей" , a: 64900, b: 57300, c: 53000};
	bs[35] = {name: "Астероид 4 Веста" , a: 289500, b: 280000, c: 229000};
	bs[36] = {name: "Спутник Сатурна Мимас" , a: 207800, b: 196700, c: 190600};
	bs[37] = {name: "Спутник Нептуна Протей" , a: 218000, b: 208000, c: 201000};
	bs[38] = {name: "Спутник Сатурна Феба" , a: 109400, b: 108500, c: 101800};
	bs[39] = {name: "Спутник Урана Миранда" , a: 240400, b: 234200, c: 232900};
	bs[40] = {name: "Спутник Сатурна Энцелад" , a: 256600, b: 251400, c: 248300};
	bs[41] = {name: "Спутник Сатурна Тефия" , a: 538400, b: 528300, c: 526300};
	bs[42] = {name: "Спутник Юпитера Ио" , a: 1829400, b: 1819400, c: 1815700};
	bs[43] = {name: "Спутник Урана Ариэль" , a: 581100, b: 577900, c: 577700};
	bs[44] = {name: "Спутник Сатурна Диона" , a: 563400, b: 561300, c: 559600};
	bs[45] = {name: "Спутник Сатурна Рея" , a: 765000, b: 763100, c: 762400};
	bs[46] = {name: "Спутник Юпитера Европа" , a: 1562600, b: 1560300, c: 1559500};
	bs[47] = {name: "Планета Меркурий" , a: 2440530, b: 2439280, c: 2438260};
	bs[48] = {name: "Спутник Сатурна Титан" , a: 2575150, b: 2574780, c: 2574470};
	bs[49] = {name: "Комета Галлея" , a: 8000, b: 4000, c: 4000};
	bs[50] = {name: "Спутник Сатурна Гиперион", a: 180100, b: 133000, c: 102700};
	bs[51] = {name: "Астероид 101955 Бенну", a: 252, b: 246, c: 228};

	for (i = 0; i < bs.length; i++) {
		document.getElementById("celest").innerHTML += '<option value = "' + i + '">' + bs[i].name + "</option>";
	}
	document.getElementById("celest").value = "1";
	addVals(document.getElementById('vals').checked);
	showInputCoords(document.getElementById('coordsFrom').value);
	// document.getElementById("it").innerHTML += delim + '"), в строках которого – координаты точек';
	var delimOptions = 'Текстовый файл (разделитель <select id = "delim" onchange = "readTextFile()">';
	delimOptions += '<option value = ",">запятая</option>';
	delimOptions += '<option value = ";">точка с запятой</option>';
	delimOptions += '<option value = " ">пробел</option>';
	delimOptions += '<option value = "	">знак табуляции</option>';
	delimOptions += '</select>';
	delimOptions += '), в строках которого – координаты точек';
	document.getElementById("it").innerHTML = delimOptions;
	
	showProjParams();
	showSemiAxes(document.getElementById("celest").value);
	rev = document.getElementById("inputCoords");
	showInputType(rev.value);
	changeOutDelim(document.getElementById("decim_delim").value);
	changeDecimDelim(document.getElementById("out_delim").value);
	setDelimsQGIS(document.getElementById("cp-qgis").checked);
}