// вычисление вспомогательных величин
function calcul_la090() {
	la = Math.abs(la_old);
	la *= Math.sign(Math.tan(la));
	la += Math.ceil((Math.abs(la_old) - Math.PI / 2) / Math.PI) * Math.PI;
}
function initCoordsAzim(i, lats, lons) {
	la_old = lons[i] * Math.PI / 180;
	calcul_la090();
	fi = lats[i] * Math.PI / 180 * fi_0;
}
function initCoords(i, lats, lons) {
	la_old = lons[i] * Math.PI / 180;
	la = Math.abs(la_old);
	var n = Math.ceil(la / Math.PI * 2);
	la = (n % 2 == 0) ? (n * Math.PI * 2 - la) : (la - (n - 1) * Math.PI * 2);
	fi_old = lats[i] * Math.PI / 180;
	fi = Math.abs(fi_old);
}

function initReCoordsAzim(i, lats, lons) {
	x_old = lons[i];
	y_old = lats[i] * fi_0;
	delta = Math.atan2(x_old, - y_old);
	la_old = delta + la_0;
	calcul_la090();
	// fi = - Math.PI / 2;
	fi = 0;
}
function initReCoordsConic(i, lats, lons) {
	x_old = lons[i];
	y_old = lats[i] * fi_0;
	delta = Math.atan2(x_old, ro_orig - y_old);
	la = 0;
	la_old = Math.PI;
	fi = - Math.PI / 2;
}
function initReCoordsCyl(i, lats, lons) {
	la_old = Math.PI / 2;
	la = la_old;
	x_old = lons[i];
	fi_old = Math.PI / 2;
	fi = fi_old;
	y_old = lats[i];
}
function initReCoordsJacobi(i, lats, lons) {
	x_old = lons[i];
	y_old = lats[i];
	la_old = Math.PI / 2;
	fi_old = Math.PI / 2;
}
function initParams() {
	t_0 = Math.cos(la) ** 2 + Math.sin(la) ** 2 / (1 - e_b2);
	t = Math.cos(fi) ** 2 * t_0 + Math.sin(fi) ** 2 / (1 - e_c2);
	// console.log(t);
	kr_3 = t_0 - 1 / (1 - e_c2);
	kr_5 = Math.cos(la) ** 2 + Math.sin(la) ** 2 / (1 - e_b2) ** 2;
	kr_1 = Math.cos(fi) ** 2 * kr_5 + Math.sin(fi) ** 2 / (1 - e_c2) ** 2;
	kr_4 = kr_5 - 1 / (1 - e_c2) ** 2;
	kr_2 = e_c2 * Math.cos(la) ** 2 + Math.sin(la) ** 2 * (e_c2 - e_b2) / (1 - e_b2) ** 2;
	g_0 = a ** 2 * kr_5 / t_0 ** 3;
}