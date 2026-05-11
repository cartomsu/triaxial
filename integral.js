
// вычисление коэффициентов Гаусса и производных вспомогательных величин
function coeffGauss() {
	e = a ** 2 * (t ** 2 + ((t_0 - 1 / (1 - e_c2)) * Math.sin(2 * fi) / 2) ** 2) / t ** 3;
	g = (a * Math.cos(fi)) ** 2 * (t ** 2 + (Math.cos(fi) * (1 - 1 / (1 - e_b2)) * Math.sin(2 * la) / 2) ** 2) / t ** 3;
	f = (t_0 - 1 / (1 - e_c2)) * (1 - 1 / (1 - e_b2));
	f = (a * Math.cos(fi)) ** 2 * f * Math.sin(2 * fi) * Math.sin(2 * la) / 4 / t ** 3;
}
// равновеликие проекции и проекции меридианного сечения
function initAdditParams() {
	coeffGauss();
	t_0_la = Math.sin(2 * la) * e_b2 / (1 - e_b2);
	t_la = t_0_la * Math.cos(fi) ** 2;
	kr_1_la = t_la * (2 - e_b2) / (1 - e_b2);
	kr_2_la = t_0_la * (2 * e_c2 - e_c2 * e_b2 - 1) / (1 - e_b2);
	kr_4_la = t_0_la * (2 - e_b2) / (1 - e_b2);
	g_0_la = a ** 2 * (kr_4_la * t_0 - 3 * kr_5 * t_0_la) / t_0 ** 4;
}
// проекции, сохраняющие длины вдоль меридианов
function initAdditParams2() {
	coeffGauss();
	r_0_la = - b * e_b2 * Math.sin(la) * Math.cos(la) / Math.sqrt((1 - e_b2 * Math.cos(la) ** 2) ** 3);
	e_mer_la = r_0_la * c ** 2 / e_mer / r_0 ** 3;
	fi_1_la = 2 * e_mer * e_mer_la * Math.tan(fi) / (Math.tan(fi) ** 2 + (1 - e_mer2) ** 2);
}
// проекции, сохраняющие угол между меридианом и параллелью
function initAdditParams3() {
	coeffGauss();
	t_fi = - kr_3 * Math.sin(2 * fi);
	kr_1_fi = - kr_4 * Math.sin(2 * fi);
	kr_6_fi = e_c2 / (1 - e_c2) * Math.sin(2 * fi);
	kr_7_fi = (2 - e_c2) / (1 - e_c2) * kr_6_fi;
	k_int_fi = kr_7_fi - (2 - e_b2) / (1 - e_b2) * kr_6_fi;
}
// конические проекции
function initAdditParams4() {
	r_0_la = - r_0 * k_r;
	r_1_la = r_0_la * Math.sqrt(1 - z_1 ** 2 / c ** 2);
	L_la = r_1 * r_1_la / L;
	fi_tg_la = - z_1 * r_1_la / (r_1 ** 2 + z_1 ** 2);
	k_r_la = e_b2 * Math.cos(2 * la) / (1 - e_b2 * Math.cos(la) ** 2) - 2 * k_r ** 2;
	alfa_la = (k_r_la - k_r * L_la / L) * (z_0 - z_1) / L;
	alfa_la *= k_r * r_1 / L * (z_0 - z_1) / L / Math.sqrt(1 + (k_r * (z_0 - z_1) / L) ** 2);
	alfa_la += (r_1_la / L - r_1 * L_la / L ** 2) * Math.sqrt(1 + (k_r * (z_0 - z_1) / L) ** 2);
	kr_1_tg_la = kr_4_la * Math.cos(fi_tg) ** 2 - kr_4 * Math.sin(2 * fi_tg) * fi_tg_la;
	t_tg_la = t_0_la * Math.cos(fi_tg) ** 2 - kr_3 * Math.sin(2 * fi_tg) * fi_tg_la;
}
// конические проекции, сохраняющие длины вдоль меридианов
function initAdditParams24() {
	fi_1_tg_la = fi_tg_la * (1 - e_mer2) + e_mer * e_mer_la * Math.sin(2 * fi_tg);
	fi_1_tg_la /= Math.sin(fi_tg) ** 2 + (Math.cos(fi_tg) * (1 - e_mer2)) ** 2;
}

// вычисление k_int и производных
// равновеликие проекции
// равновеликая азимутальная
function deriv_azimEqualArea() {
	k_int_la = (1 - e_c2) * (2 * kr_2 * kr_4_la - kr_4 * kr_2_la) / 2 / Math.sqrt(kr_2 ** 3);
	k_int_la += (kr_2_la * t_0 - 2 * t_0_la * kr_2) / 2 / Math.sqrt(kr_2) / (1 - e_c2) / t_0 ** 2;
	k_int_la = (k_int_la - t_0_la * k_int) / kr_3;
	ro_derivEqualArea();
}
// равновеликая азимутальная, частный случай
function deriv_bc_azimEqualArea() {
	if (Math.cos(la) ** 2 < prec ** 3) {
		if (fi == Math.PI / 2) { ro_fi == - a * Math.sqrt(1 - e_c2) }
		else { ro_fi = - Math.sqrt(e * g) / ro }
		ro_la = 0;
	} else { deriv_azimEqualArea() }
}
// равновеликая цилиндрическая
function deriv_cylEqualArea() {
	k_int_la = (1 - e_c2) * (2 * kr_2 * kr_4_la - kr_4 * kr_2_la) / 2 / Math.sqrt(kr_2 ** 3);
	k_int_la += (kr_2_la * t_0 - 2 * t_0_la * kr_2) / 2 / Math.sqrt(kr_2) / (1 - e_c2) / t_0 ** 2;
	k_int_la = (k_int_la - t_0_la * k_int) / kr_3;
	y_derivEqualArea();
}
// равновеликая цилиндрическая, частный случай
function deriv_bc_cylEqualArea() {
	if (Math.cos(la) ** 2 < prec ** 3) {
		y_fi = Math.sqrt(e * g / g_0);
		y_la = 0;
	} else { deriv_cylEqualArea() }
}
// равновеликая коническая
function deriv_conEqualArea() {
	k_int_la = (1 - e_c2) * (2 * kr_2 * kr_4_la - kr_4 * kr_2_la) / 2 / Math.sqrt(kr_2 ** 3);
	k_int_la += (kr_2_la * t_0 - 2 * t_0_la * kr_2) / 2 / Math.sqrt(kr_2) / (1 - e_c2) / t_0 ** 2;
	k_int_la = (k_int_la - t_0_la * k_int) / kr_3;
	ro_la = Math.abs(Math.sin(fi) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1)) * Math.sqrt(t_tg);
	ro_la /= Math.abs(Math.sin(fi_tg) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1_tg)) * Math.sqrt(t);
	ro_la = Math.log(ro_la) / Math.sqrt(t_0) * (k_int * (alfa_la / alfa + t_0_la / 2 / t_0) - k_int_la);
	ro_fi = Math.sin(fi) / (1 - e_c2) / Math.sqrt(t_0) * (kr_2_la / Math.sqrt(kr_2) + Math.sqrt(kr_2) * t_tg_la / t_tg);
	ro_fi += t_0_la * Math.sqrt(kr_1) / t_0 + kr_1_la / Math.sqrt(kr_1) + Math.sqrt(kr_1) * t_tg_la / t_tg;
	ro_la -= ro_fi * k_int / 2 / Math.abs(Math.sin(fi) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1));
	ro_fi = Math.sin(fi_tg) * (kr_2_la / Math.sqrt(kr_2) + t_la * Math.sqrt(kr_2) / t) / 2;
	ro_fi += fi_tg_la * Math.cos(fi_tg) * Math.sqrt(kr_2);
	ro_fi /= Math.abs(Math.sin(fi_tg) * Math.sqrt(kr_2) + (1 - e_c2) * Math.sqrt(t_0 * kr_1_tg));
	ro_la += ro_fi * k_int / Math.sqrt(t_0);
	ro_fi = t_0_la * Math.sqrt(kr_1_tg) / t_0 + kr_1_tg_la / Math.sqrt(kr_1_tg) + Math.sqrt(kr_1_tg) * t_la / t;
	ro_fi /= Math.abs(Math.sin(fi_tg) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1_tg));
	ro_la += ro_fi * k_int / 2;
	ro_fi = kr_1_la / 2 / Math.sqrt(kr_1) - Math.sqrt(kr_1) * (t_la / t + t_0_la / 2 / t_0);
	ro_la -= ro_fi * Math.sin(fi) / t_0 / t;
	ro_fi = kr_1_tg_la / 2 / Math.sqrt(kr_1_tg) - Math.sqrt(kr_1_tg) * (t_tg_la / t_tg + t_0_la / 2 / t_0);
	ro_la += ro_fi * Math.sin(fi_tg) / t_0 / t_tg;
	ro_fi = Math.sin(fi) * Math.sqrt(kr_1) / t - Math.sin(fi_tg) * Math.sqrt(kr_1_tg) / t_tg;
	ro_la += (alfa_la / alfa + t_0_la / 2 / t_0) / t_0 * ro_fi;
	ro_la += fi_tg_la * Math.cos(fi_tg) * Math.sqrt(kr_1_tg) / t_0 / t_tg;
	ro_la *= a ** 2 / 2 / ro / alfa;
	ro_la += L * L_la / ro;
	ro_fi = - Math.sqrt(e * g - f ** 2) / ro / alfa;
}
// равновеликая коническая, частный случай
function deriv_bc_conEqualArea() {
	if (Math.cos(la) ** 2 < prec ** 3) {
		ro_fi = - Math.sqrt(e * g) / ro / alfa;
		ro_la = 0;
	} else { deriv_conEqualArea() }
}
// проекции меридианного сечения
// азимутальная меридианного сечения
function deriv_azimMerSec() {
	k_int_la = k_int * (t_0_la / kr_3 + t_0_la / 2 / t_0 - kr_2_la / 2 / kr_2);
	ro_derivMerSec();
}
// азимутальная меридианного сечения, частный случай
function deriv_bc_azimMerSec() {
	k_int_la = e_c / Math.sqrt(t_0) * Math.cos(la) * t_0_la / 2 - e_c * Math.sqrt(t_0) * Math.sin(la);
	if (Math.cos(la) ** 2 < prec ** 3) {
		ro_fi = - ro * Math.sqrt(e / g);
		ro_la = 0;
	} else { ro_derivMerSec() }
}
// цилиндрическая меридианного сечения
function deriv_cylMerSec() {
	k_int_la = k_int * (t_0_la / kr_3 + t_0_la / 2 / t_0 - kr_2_la / 2 / kr_2);
	y_derivMerSec();
}
// цилиндрическая меридианного сечения, частный случай
function deriv_bc_cylMerSec() {
	k_int_la = e_c / Math.sqrt(t_0) * Math.cos(la) * t_0_la / 2 - e_c * Math.sqrt(t_0) * Math.sin(la);
	if (Math.cos(la) ** 2 < prec ** 3) {
		y_fi = Math.sqrt(e * g_0 / g);
		y_la = 0;
	} else { y_derivMerSec() }
}
// коническая меридианного сечения
function deriv_conMerSec() {
	k_int_la = k_int * (t_0_la / kr_3 + t_0_la / 2 / t_0 - kr_2_la / 2 / kr_2);
	// 5
	ro_la = (1 - e_c2) * Math.sqrt(kr_2) * (kr_1 * t_0_la + kr_1_la * t_0) + kr_2_la * Math.sqrt(kr_1 * t_0) * Math.sin(fi);
	ro_la /= 2 * Math.sqrt(t_0 * kr_1 * kr_2) * (Math.sqrt(kr_2) * Math.sin(fi) + (1 - e_c2) * Math.sqrt(t_0 * kr_1));
	// 6
	ro_fi = (2 * kr_2 * fi_tg_la * Math.cos(fi_tg) + kr_2_la * Math.sin(fi_tg)) / Math.sqrt(kr_2);
	// 7
	ro_fi += ((1 - e_c2) * (t_0_la * kr_1_tg + t_0 * kr_1_tg_la)) / Math.sqrt(t_0 * kr_1_tg);
	ro_fi /= 2 * (Math.sqrt(kr_2) * Math.sin(fi_tg) + (1 - e_c2) * Math.sqrt(t_0 * kr_1_tg));
	ro_la -= ro_fi;
	// 1-3
	ro_la += t_tg_la / 2 / t_tg - t_la / 2 / t;
	ro_la *= alfa * k_int;
	// 2
	ro_fi = 2 * fi_tg_la * Math.cos(fi_tg) * Math.sqrt(kr_1_tg) + (1 - e_c2) * kr_1_tg_la;
	ro_fi /= 2 * (Math.sin(fi_tg) * Math.sqrt(kr_1_tg) + (1 - e_c2) * kr_1_tg);
	ro_la += alfa * ro_fi;
	// 3-1
	ro_la -= alfa * (1 - e_c2) * kr_1_la / 2 / (Math.sin(fi) * Math.sqrt(kr_1) + (1 - e_c2) * kr_1);
	// 3-2
	ro_la += alfa * fi_tg_la * Math.tan(fi_tg);
	// 4
	ro_fi = (Math.sin(fi) * Math.sqrt(kr_2) + (1 - e_c2) * Math.sqrt(t_0 * kr_1)) * Math.sqrt(t_tg);
	ro_fi /= (Math.sin(fi_tg) * Math.sqrt(kr_2) + (1 - e_c2) * Math.sqrt(t_0 * kr_1_tg)) * Math.sqrt(t);
	ro_la += (alfa_la * k_int + alfa * k_int_la) * Math.log(ro_fi);
	// 1-2
	ro_la += alfa_la * Math.log((Math.sin(fi_tg) + (1 - e_c2) * Math.sqrt(kr_1_tg)) * Math.cos(fi));
	ro_la -= alfa_la * Math.log((Math.sin(fi) + (1 - e_c2) * Math.sqrt(kr_1)) * Math.cos(fi_tg));
	// 1-1
	ro_la += L_la / L;
	ro_la *= ro;
	ro_fi = - alfa * ro * e / Math.sqrt(e * g - f ** 2);
}
// коническая меридианного сечения, частный случай
function deriv_bc_conMerSec() {
	if (Math.cos(la) ** 2 < prec ** 3) {
		ro_fi = - alfa * ro * Math.sqrt(e / g);
		ro_la = 0;
	} else { deriv_conMerSec() }
}
// проекции, сохраняющие длины вдоль меридианов
// сохраняющая длины цилиндрическая
function deriv_cylEquidist() {
	y_fi = e_mer_la * Math.sin(fi_1) + e_mer * fi_1_la * Math.cos(fi_1);
	y_fi *= r_0 * e_mer ** 3 * Math.sin(fi_1) ** 2 * Math.cos(fi_1) / (Math.sqrt(1 - e_mer2 * Math.sin(fi_1) ** 2)) ** 3;
	y_la = e_mer_la * Math.sin(2 * fi_1) + e_mer * fi_1_la * Math.cos(2 * fi_1);
	y_la *= r_0 * e_mer / Math.sqrt(1 - e_mer2 * Math.sin(fi_1) ** 2);
	y_la = r_0_la * y / r_0 - y_la - y_fi;
	y_la += r_0 * e_mer_la / e_mer * (calculEllInt2(fi_1, e_mer2) - calculEllInt1(fi_1, e_mer2));
	y_la += r_0 * fi_1_la * Math.sqrt(1 - e_mer2 * Math.sin(fi_1) ** 2);
	y_fi = Math.sqrt(e);
}
// сохраняющая длины азимутальная
function deriv_azimEquidist() {
	ro_fi = e_mer_la * Math.sin(fi_1) + e_mer * fi_1_la * Math.cos(fi_1);
	ro_fi *= r_0 * e_mer ** 3 * Math.sin(fi_1) ** 2 * Math.cos(fi_1) / (Math.sqrt(1 - e_mer2 * Math.sin(fi_1) ** 2)) ** 3;
	ro_la = e_mer_la * Math.sin(2 * fi_1) + e_mer * fi_1_la * Math.cos(2 * fi_1);
	ro_la *= r_0 * e_mer / Math.sqrt(1 - e_mer2 * Math.sin(fi_1) ** 2);
	ro_la = r_0_la * ro / r_0 + ro_la + ro_fi;
	ro_la += r_0 * e_mer_la / e_mer * (calculEllInt2(Math.PI / 2, e_mer2) - calculEllInt1(Math.PI / 2, e_mer2));
	ro_la -= r_0 * fi_1_la * Math.sqrt(1 - e_mer2 * Math.sin(fi_1) ** 2);
	ro_la -= r_0 * e_mer_la / e_mer * (calculEllInt2(fi_1, e_mer2) - calculEllInt1(fi_1, e_mer2));
	ro_fi = - Math.sqrt(e);
}
// сохраняющая длины коническая
function deriv_conEquidist() {
	ro_fi = (e_mer_la * Math.sin(fi_1) + e_mer * fi_1_la * Math.cos(fi_1)) * Math.cos(fi_1);
	ro_fi *= r_0 * e_mer ** 3 * Math.sin(fi_1) ** 2 / (Math.sqrt(1 - e_mer2 * Math.sin(fi_1) ** 2)) ** 3;
	y_fi = (e_mer_la * Math.sin(fi_1_tg) + e_mer * fi_1_tg_la * Math.cos(fi_1_tg)) * Math.cos(fi_1_tg);
	y_fi *= r_0 * e_mer ** 3 * Math.sin(fi_1_tg) ** 2 / (Math.sqrt(1 - e_mer2 * Math.sin(fi_1_tg) ** 2)) ** 3;
	ro_la = e_mer_la * Math.sin(2 * fi_1) + e_mer * fi_1_la * Math.cos(2 * fi_1);
	ro_la *= r_0 * e_mer / Math.sqrt(1 - e_mer2 * Math.sin(fi_1) ** 2);
	ro_la = r_0_la * (ro - L) / r_0 + ro_la + ro_fi - y_fi;
	ro_fi = e_mer_la * Math.sin(2 * fi_1_tg) + e_mer * fi_1_tg_la * Math.cos(2 * fi_1_tg);
	ro_fi *= r_0 * e_mer / Math.sqrt(1 - e_mer2 * Math.sin(fi_1_tg) ** 2);
	ro_la -= ro_fi;
	ro_la += r_0 * e_mer_la / e_mer * (calculEllInt2(fi_1_tg, e_mer2) - calculEllInt1(fi_1_tg, e_mer2));
	ro_la -= r_0 * fi_1_la * Math.sqrt(1 - e_mer2 * Math.sin(fi_1) ** 2);
	ro_la += r_0 * fi_1_tg_la * Math.sqrt(1 - e_mer2 * Math.sin(fi_1_tg) ** 2);
	ro_la -= r_0 * e_mer_la / e_mer * (calculEllInt2(fi_1, e_mer2) - calculEllInt1(fi_1, e_mer2));
	ro_la += L_la;
	ro_fi = - Math.sqrt(e);
}
// сохраняющая длины цилиндрическая, частный случай
function deriv_bc_cylEquidist() {
	if (Math.cos(la) ** 2 < prec ** 3) {
		y_fi = Math.sqrt(e);
		y_la = 0;
	} else { deriv_cylEquidist() }
}
// сохраняющая длины азимутальная, частный случай
function deriv_bc_azimEquidist() {
	if (Math.cos(la) ** 2 < prec ** 3) {
		ro_fi = - Math.sqrt(e);
		ro_la = 0;
	} else { deriv_azimEquidist() }
}
// сохраняющая длины коническая, частный случай
function deriv_bc_conEquidist() {
	if (Math.cos(la) ** 2 < prec ** 3) {
		ro_fi = - Math.sqrt(e);
		ro_la = 0;
	} else { deriv_conEquidist() }
}
// проекции, сохраняющие угол между меридианом и параллелью
// сохраняющая угол азимутальная
function deriv_azimSavAgle() {
	if (k_int > 0) {
		ro_fi = Math.sin(fi) * (kr_1_fi * Math.sqrt(k_int) - k_int_fi * Math.sqrt(kr_1));
		ro_fi /= 2 * Math.cos(fi) ** 2 * (1 - e_c2) * (k_int * kr_1 - Math.sqrt(kr_1 * k_int ** 3));
		ro_fi += Math.sin(fi) / (2 * Math.cos(fi) ** 2 * (1 - e_c2) * Math.sqrt(k_int)) * (kr_6_fi / kr_6 - t_fi / t);
		ro_la = Math.sin(fi) * (kr_7_fi * Math.sqrt(k_int) - k_int_fi * Math.sqrt(kr_7));
		ro_la /= 2 * Math.cos(fi) ** 2 * (1 - e_c2) * (k_int * kr_7 - Math.sqrt(kr_7 * k_int ** 3));
		ro_fi -= ro_la;
		ro_la = (1 - e_b2) * Math.sin(fi) / 2 / (2 - e_b2) / Math.cos(fi) ** 2;
		ro_la *= kr_7_fi / Math.sqrt(kr_7) - kr_1_fi / Math.sqrt(kr_1);
		ro_fi += ro_la;
		ro_la = Math.log((Math.sqrt(kr_7) - Math.sqrt(k_int)) * Math.sqrt(kr_6 / t) / (Math.sqrt(kr_1) - Math.sqrt(k_int)));
		ro_la *= 2 * k_int * (1 + Math.sin(fi) ** 2) - k_int_fi * Math.sin(fi) * Math.cos(fi);
		ro_la /= 2 * Math.cos(fi) ** 3 * (1 - e_c2) * Math.sqrt(k_int ** 3);
		ro_fi += ro_la;
		ro_fi += (1 + Math.sin(fi) ** 2) * (1 - e_b2) * (Math.sqrt(kr_7) - Math.sqrt(kr_1)) / Math.cos(fi) ** 3 / (2 - e_b2);
	} else if (k_int < 0) {
		ro_fi = Math.asin((1 - e_b2) * (kr_1 + kr_7) / (2 - e_b2) / t - kr_6 / t);
		ro_fi -= Math.asin(2 * (1 - e_b2) * kr_7 / (2 - e_b2) / kr_6 - 1);
		ro_fi *= k_int_fi * Math.sin(fi) * Math.cos(fi) - 2 * k_int * (1 + Math.sin(fi) ** 2);
		ro_fi /= 4 * Math.cos(fi) ** 3 * (1 - e_c2) * Math.sqrt(- (k_int ** 3));
		ro_la = Math.sqrt((1 - e_b2) / (- k_int * kr_7)) * (kr_7_fi * kr_6 - kr_6_fi * kr_7) * Math.sin(fi);
		ro_la /= Math.sqrt(kr_6 * (2 - e_b2) - kr_7 * (1 - e_b2)) * kr_6 * (1 - e_c2) * 2 * Math.cos(fi) ** 2;
		ro_fi -= ro_la;
		ro_la = (1 - e_b2) * ((kr_1_fi + kr_7_fi) * t - t_fi * (kr_1 + kr_7)) - (2 - e_b2) * (kr_6_fi * t - t_fi * kr_6);
		ro_la /= Math.sqrt((t * (2 - e_b2)) ** 2 - ((1 - e_b2) * (kr_1 + kr_7) - kr_6 * (2 - e_b2)) ** 2);
		ro_la *= Math.sin(fi) / (2 * t * Math.cos(fi) ** 2 * (1 - e_c2) * Math.sqrt(- k_int));
		ro_fi += ro_la;
		ro_fi += (1 - e_b2) * (1 + Math.sin(fi) ** 2) / (2 - e_b2) / Math.cos(fi) ** 3 * (Math.sqrt(kr_7) - Math.sqrt(kr_1));
		ro_fi += (1 - e_b2) * Math.sin(fi) / (2 - e_b2) / Math.cos(fi) ** 2 * (kr_7_fi / 2 / Math.sqrt(kr_7));
		ro_fi -= (1 - e_b2) * Math.sin(fi) / (2 - e_b2) / Math.cos(fi) ** 2 * (kr_1_fi / 2 / Math.sqrt(kr_1));
	} else {
		ro_fi = (kr_1_fi / Math.sqrt(kr_1 ** 3) - kr_7_fi / Math.sqrt(kr_7 ** 3)) / 2 * (a / c) ** 2;
		ro_fi += (kr_7_fi / Math.sqrt(kr_7) - kr_1_fi / Math.sqrt(kr_1)) / 2 * (1 - e_b2) / (2 - e_b2);
		ro_fi *= Math.sin(fi) / Math.cos(fi) ** 2;
		ro_fi += (1 + Math.sin(fi) ** 2) / Math.cos(fi) ** 3 * (a / c) ** 2 * (1 / Math.sqrt(kr_7) - 1 / Math.sqrt(kr_1));
		ro_fi += (1 + Math.sin(fi) ** 2) / Math.cos(fi) ** 3 * (1 - e_b2) / (2 - e_b2) * (Math.sqrt(kr_7) - Math.sqrt(kr_1));
	}
	ro_fi += Math.sqrt(kr_7) / kr_6 / Math.cos(fi);
	ro_fi *= (- ro);
	if (fi == Math.PI / 2) { ro_fi = - a * Math.sqrt(1 - e_c2) }
	ro_la = - ro * f / Math.sqrt(e * g - f ** 2);
}
// сохраняющая угол цилиндрическая
function deriv_cylSavAgle() {
	y_fi = Math.sqrt(g_0 * e / g);
	y_fi += gaussQuadFormula(0, la, "deriv_cylSavAgle");
	y_la = Math.sqrt(g_0 / (e * g - f ** 2)) * f; 
}
function intSavAngle(la) {
	var t_0_int, t_int, kr_3_int, kr_5_int, g_0_int, e_int, g_int, f_int;
	t_0_int = Math.cos(la) ** 2 + Math.sin(la) ** 2 / (1 - e_b2);
	t_int = Math.cos(fi) ** 2 * t_0_int + Math.sin(fi) ** 2 / (1 - e_c2);
	kr_3_int = t_0_int - 1 / (1 - e_c2);
	kr_5_int = Math.cos(la) ** 2 + Math.sin(la) ** 2 / (1 - e_b2) ** 2;
	g_0_int = a ** 2 * kr_5_int / t_0_int ** 3;
	e_int = a ** 2 * (t_int ** 2 + ((t_0_int - 1 / (1 - e_c2)) * Math.sin(2 * fi) / 2) ** 2) / t_int ** 3;
	g_int = t_int ** 2 + (Math.cos(fi) * (1 - 1 / (1 - e_b2)) * Math.sin(2 * la) / 2) ** 2;
	g_int = (a * Math.cos(fi)) ** 2 * g_int / t_int ** 3;
	f_int = (t_0_int - 1 / (1 - e_c2)) * (1 - 1 / (1 - e_b2));
	f_int = (a * Math.cos(fi)) ** 2 * f_int * Math.sin(2 * fi) * Math.sin(2 * la) / 4 / t_int ** 3;
	t_fi = - kr_3_int * Math.sin(2 * fi);
	t_0_la = Math.sin(2 * la) * e_b2 / (1 - e_b2);
	t_la = t_0_la * Math.cos(fi) ** 2;
	e_fi = - (a ** 2) * t_fi * (4 * t_int ** 2 + 4 * t_int * Math.cos(2 * fi) * kr_3_int + 3 * t_fi ** 2) / 4 / t_int ** 4;
	g_fi = 4 * (t_int * Math.cos(fi)) ** 2 * t_fi + 4 * t_int ** 3 * Math.sin(2 * fi);
	g_fi = - (a ** 2) * (g_fi + 2 * t_int * Math.sin(2 * fi) * t_la * t_0_la + 3 * t_la ** 2 * t_fi) / 4 / t_int ** 4;
	f_fi = 2 * t_int * Math.cos(2 * fi) - 4 * t_int * Math.sin(fi) ** 2 + 3 * t_fi * Math.sin(2 * fi);
	f_fi = - (a ** 2) * t_la * kr_3_int * f_fi / 4 / t_int ** 4;
	var res = 2 * f_fi * (e_int * g_int - f_int ** 2);
	res -= f_int * (e_fi * g_int + e_int * g_fi - 2 * f_int * f_fi);
	res *= Math.sqrt(g_0_int) / 2 / Math.sqrt((e_int * g_int - f_int ** 2) ** 3);
	return res;
}
// производные полярного расстояния и вертикальной координаты
function ro_derivEqualArea() {
	// переменная используется для упрощения:
	ro_fi = Math.sin(fi) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1) * (1 - e_c2);
	ro_la = Math.log((Math.sqrt(kr_2) + Math.sqrt(t_0)) * Math.sqrt(t * (1 - e_c2)) / ro_fi);
	ro_la = ro_la * (2 * t_0 * k_int_la - t_0_la * k_int) / Math.sqrt(t_0 ** 3) / 2;
	ro_la -= k_int * kr_2_la * Math.sin(fi) / 2 / Math.sqrt(t_0 * kr_2) / ro_fi;
	ro_la -= k_int * (1 - e_c2) * (t_0_la * kr_1 + t_0 * kr_1_la) / 2 / t_0 / Math.sqrt(kr_1) / ro_fi;
	ro_la -= Math.sin(fi) * (kr_1_la * t * t_0 - 2 * (t * t_0_la + t_la * t_0) * kr_1) / 2 / t / t / t_0 ** 2 / Math.sqrt(kr_1);
	ro_la += k_int * (kr_2 * t_la + kr_2_la * t) / 2 / t / (Math.sqrt(t_0) * kr_2 + Math.sqrt(kr_2) * t_0);
	ro_la += k_int * (t * t_0_la + t_la * t_0) / 2 / t / t_0 / (Math.sqrt(t_0) + Math.sqrt(kr_2));
	ro_la = (ro_la - t_0_la / t_0 ** 2) * a ** 2 / 2 / ro;
	// возвращение истинного значения использованной на время переменной
	if (fi == Math.PI / 2) { ro_fi = - a * Math.sqrt(1 - e_c2) }
	else { ro_fi = - Math.sqrt(e * g - f ** 2) / ro }
}
function y_derivEqualArea() {
	y_fi = Math.sin(fi) * (kr_1_la * t * t_0 - 2 * t_la * t_0 * kr_1 - t * t_0_la * kr_1);
	y_fi = y_fi / Math.sqrt(kr_1 * t_0 ** 3) / 2 / t ** 2;
	y_la = (1 - e_c2) * Math.sqrt(kr_2) * (t_0_la * kr_1 + t_0 * kr_1_la) + Math.sin(fi) * kr_2_la * Math.sqrt(t_0 * kr_1);
	y_la = y_la / (Math.sin(fi) * kr_2 * Math.sqrt(t_0 * kr_1) + (1 - e_c2) * Math.sqrt(kr_2) * t_0 * kr_1) / 2 * k_int;
	y_la += k_int_la * Math.log((Math.sin(fi) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1)) / Math.sqrt(kr_5 * t));
	y_la -= k_int * (kr_4_la * t + kr_5 * t_la) / kr_5 / t / 2;
	y_la = a ** 2 / Math.sqrt(g_0 * t_0) / 2 * (y_la + y_fi);
	y_la -= y * (t_0_la / t_0 / 2 + g_0_la / g_0 / 2);
	y_fi = Math.sqrt((e * g - f ** 2) / g_0);
}
function ro_derivMerSec() {
	ro_fi = - ro * e / Math.sqrt(e * g - f ** 2);
	ro_la = (1 - e_c2) * Math.sqrt(kr_2) * (t_0_la * kr_1 + kr_1_la * t_0);
	ro_la = (ro_la + Math.sin(fi) * kr_2_la * Math.sqrt(kr_1 * t_0)) * k_int / 2;
	ro_la = ro_la / (Math.sin(fi) * kr_2 * Math.sqrt(kr_1 * t_0) + (1 - e_c2) * t_0 * kr_1 * Math.sqrt(kr_2));
	ro_la = ro_la + k_int_la * Math.log(Math.sin(fi) * Math.sqrt(kr_2) + (1 - e_c2) * Math.sqrt(t_0 * kr_1));
	ro_la = ro_la - kr_1_la * (1 - e_c2) / (Math.sin(fi) * Math.sqrt(kr_1) + kr_1 * (1 - e_c2)) / 2;
	ro_la -= k_int * (kr_2_la * Math.sqrt(t_0) + t_0_la * Math.sqrt(kr_2)) / (kr_2 * Math.sqrt(t_0) + t_0 * Math.sqrt(kr_2)) / 2;
	ro_la = ro_la - k_int_la * Math.log((1 - e_c2) * t) / 2 - k_int * t_la / 2 / t;
	ro_la = (ro_la - k_int_la * Math.log(Math.sqrt(kr_2) + Math.sqrt(t_0))) * ro;
}
function y_derivMerSec() {
	y_fi = e * Math.sqrt(g_0 / (e * g - f ** 2));
	y_la = (1 - e_c2) * Math.sqrt(kr_2) * (t_0_la * kr_1 + kr_1_la * t_0);
	y_la = (y_la + Math.sin(fi) * kr_2_la * Math.sqrt(kr_1 * t_0)) * k_int / 2;
	y_la = y_la / (Math.sin(fi) * kr_2 * Math.sqrt(kr_1 * t_0) + (1 - e_c2) * t_0 * kr_1 * Math.sqrt(kr_2));
	y_la = (1 - e_c2) * kr_1_la / 2 / (Math.sqrt(kr_1) * Math.sin(fi) + (1 - e_c2) * kr_1) - y_la;
	y_la -= k_int_la * Math.log(Math.sin(fi) * Math.sqrt(kr_2) + (1 - e_c2) * Math.sqrt(kr_1 * t_0));
	y_la += k_int_la * Math.log(Math.sqrt(kr_5 * t) * (1 - e_c2));
	y_la += (k_int - 1) * kr_4_la / kr_5 / 2 + k_int * t_la / t / 2;
	y_la = y * g_0_la / 2 / g_0 + y_la * Math.sqrt(g_0);
}