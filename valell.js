
// масштаб длин вдоль меридиана
function calculKmerAzim() {
	if (fi == Math.PI / 2) { return - ro_fi / a / Math.sqrt(1 - e_c2) }
	else { return - ro_fi / Math.sqrt(e) }
}
function calculKmerCyl() {
	return y_fi / Math.sqrt(e);
}
function calculKscaleJacobi() {
	return Math.sqrt((a ** 2 - b ** 2) / Math.sqrt(p_eq ** 2 - 4 * q_eq));
}
// масштаб длин вдоль параллели
function calculKparAzim() {
	if (fi == Math.PI / 2) { return 1 }
	else { return Math.sqrt((ro ** 2 + ro_la ** 2) / g) }
}
function calculKparCyl() {
	return Math.sqrt((g_0 + y_la ** 2) / g);
}
function calculKparCon() {
	return Math.sqrt(((ro * alfa) ** 2 + ro_la ** 2) / g);
}
// масштаб площадей
function calculKareaAzim() {
	if (fi == Math.PI / 2) { return 1 }
	else { return - ro * ro_fi / Math.sqrt(e * g - f ** 2) }
}
function calculKareaCyl() {
	return y_fi * Math.sqrt(g_0 / (e * g - f ** 2));
}
function calculKareaCon() {
	return - alfa * ro * ro_fi / Math.sqrt(e * g - f ** 2);
}
function calculKareaJacobi() {
	return (a ** 2 - b ** 2) / Math.sqrt(p_eq ** 2 - 4 * q_eq);
}
// наибольшее искажение углов
function calculTmaxAzim() {
	if (fi == Math.PI / 2) { return 0 }
	else { return 360 * Math.asin((calculKmaxAzim() - calculKminAzim()) / (calculKmaxAzim() + calculKminAzim())) / Math.PI }
}
function calculTmaxCyl() {
	return 360 * Math.asin((calculKmaxCyl() - calculKminCyl()) / (calculKmaxCyl() + calculKminCyl())) / Math.PI;
}
function calculTmaxCon() {
	return 360 * Math.asin((calculKmaxCon() - calculKminCon()) / (calculKmaxCon() + calculKminCon())) / Math.PI;
}
function calculTmaxJacobi() {
	return 0;
}
// угол между меридианом и параллелью в проекции
function calculOmProjAzim() {
	if (fi == Math.PI / 2) { return 90 }
	else { return 180 * Math.acos(- ro_la / Math.sqrt(ro ** 2 + ro_la ** 2)) / Math.PI }
}
function calculOmProjCyl() {
	return 180 * Math.acos(y_la / Math.sqrt(g_0 + y_la ** 2)) / Math.PI;
}
function calculOmProjCon() {
	return 180 * Math.acos(- ro_la / Math.sqrt((ro * alfa) ** 2 + ro_la ** 2)) / Math.PI;
}
function calculOmProjJacobi() {
	return 180 * Math.asin(Math.sqrt(1 - f ** 2 / e / g)) / Math.PI;
}
// параметры эллипса искажений
// экстремальные масштабы в азимутальных проекциях
function calculKmaxAzim() {
	var ga_0 = Math.PI * calculGa0Azim() / 180;
	var kmax = (e * ro_la ** 2 - 2 * f * ro_fi * ro_la + g * ro_fi ** 2) * Math.sin(ga_0) ** 2;
	kmax -= 2 * ro * (f * ro_fi - e * ro_la) * Math.sin(ga_0) * Math.cos(ga_0);
	kmax += e * (ro * Math.cos(ga_0)) ** 2;
	kmax = - ro * ro_fi / Math.sqrt(kmax);
	return kmax;
}
function calculKminAzim() {
	var ga_0 = Math.PI * calculGa0Azim() / 180;
	var kmin = (e * ro_la ** 2 - 2 * f * ro_fi * ro_la + g * ro_fi ** 2) * Math.cos(ga_0) ** 2;
	kmin += 2 * ro * (f * ro_fi - e * ro_la) * Math.sin(ga_0) * Math.cos(ga_0);
	kmin += e * (ro * Math.sin(ga_0)) ** 2;
	kmin = - ro * ro_fi / Math.sqrt(kmin);
	return kmin;
}
// экстремальные масштабы в цилиндрических проекциях
function calculKmaxCyl() {
	var ga_0 = Math.PI * calculGa0Cyl() / 180;
	var kmax = (e * y_la ** 2 - 2 * f * y_fi * y_la + g * y_fi ** 2) * Math.sin(ga_0) ** 2;
	kmax -= 2 * Math.sqrt(g_0) * (e * y_la - f * y_fi) * Math.sin(ga_0) * Math.cos(ga_0);
	kmax += e * g_0 * Math.cos(ga_0) ** 2;
	kmax = y_fi * Math.sqrt(g_0 / kmax);
	return kmax;
}
function calculKminCyl() {
	var ga_0 = Math.PI * calculGa0Cyl() / 180;
	var kmin = (e * y_la ** 2 - 2 * f * y_fi * y_la + g * y_fi ** 2) * Math.cos(ga_0) ** 2;
	kmin += 2 * Math.sqrt(g_0) * (e * y_la - f * y_fi) * Math.sin(ga_0) * Math.cos(ga_0);
	kmin += e * g_0 * Math.sin(ga_0) ** 2;
	kmin = y_fi * Math.sqrt(g_0 / kmin);
	return kmin;
}
// экстремальные масштабы в конических проекциях
function calculKmaxCon() {
	var ga_0 = Math.PI * calculGa0Con() / 180;
	var kmax = (e * ro_la ** 2 - 2 * f * ro_fi * ro_la + g * ro_fi ** 2) * Math.sin(ga_0) ** 2;
	kmax -= 2 * ro * alfa * (f * ro_fi - e * ro_la) * Math.sin(ga_0) * Math.cos(ga_0);
	kmax += e * (ro * alfa * Math.cos(ga_0)) ** 2;
	kmax = - ro * ro_fi * alfa / Math.sqrt(kmax);
	return kmax;
}
function calculKminCon() {
	var ga_0 = Math.PI * calculGa0Con() / 180;
	var kmin = (e * ro_la ** 2 - 2 * f * ro_fi * ro_la + g * ro_fi ** 2) * Math.cos(ga_0) ** 2;
	kmin += 2 * ro * alfa * (f * ro_fi - e * ro_la) * Math.sin(ga_0) * Math.cos(ga_0);
	kmin += e * (ro * alfa * Math.sin(ga_0)) ** 2;
	kmin = - ro * ro_fi * alfa / Math.sqrt(kmin);
	return kmin;
}
// угол поворота эллипса относительно меридиана
function calculGa0Jacobi() {
	return 0;
}
function calculGa0Azim() {
	var ga_0 = e * (ro_la ** 2 - ro ** 2) - 2 * f * ro_fi * ro_la + g * ro_fi ** 2;
	ga_0 = Math.atan2(2 * ro * (f * ro_fi - e * ro_la), ga_0) / 2;
	return 180 * ga_0 / Math.PI;
}
function calculGa0Cyl() {
	var ga_0 = e * (y_la ** 2 - g_0) - 2 * f * y_fi * y_la + g * y_fi ** 2;
	ga_0 = Math.atan2(2 * Math.sqrt(g_0) * (e * y_la - f * y_fi), ga_0) / 2;
	return 180 * ga_0 / Math.PI;
}
function calculGa0Con() {
	var ga_0 = e * (ro_la ** 2 - (ro * alfa) ** 2) - 2 * f * ro_fi * ro_la + g * ro_fi ** 2;
	ga_0 = Math.atan2(2 * ro * alfa * (f * ro_fi - e * ro_la), ga_0) / 2;
	return 180 * ga_0 / Math.PI;
}
// угол поворота эллипса относительно вертикальной оси
function calculGa0vertAzim() {
	return calculGa0Azim() - 180 * delta / Math.PI;
}
function calculGa0vertCon() {
	return calculGa0Con() - 180 * delta / Math.PI;
}