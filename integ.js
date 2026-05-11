// равновеликие проекции
function mainEqualArea() {
	k_int = 1 / kr_3 * ((1 - e_c2) * kr_4 / Math.sqrt(kr_2) + Math.sqrt(kr_2) / (1 - e_c2) / t_0);
	ro = (Math.sin(fi) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1)) / Math.sqrt(- kr_4 * t);
	ro = k_int * Math.log(ro);
	ro += Math.sin(fi) * Math.sqrt(kr_1) / t / Math.sqrt(t_0);
	ro = a ** 2 / 2 / Math.sqrt(t_0) * ro;
}
// равновеликая азимутальная
function azimEqualArea() {
	c_int = k_int * Math.log((Math.sqrt(kr_2) + Math.sqrt(t_0)) / Math.sqrt(- (1 - e_c2) * kr_4));
	c_int = a ** 2 / 2 / Math.sqrt(t_0) * (1 / Math.sqrt(t_0) + c_int);
	ro = Math.sqrt(2 * (c_int.toFixed(dig + 1) - ro.toFixed(dig + 1)));
}
// равновеликая цилиндрическая
function cylEqualArea() {
	c_int = a ** 2 / 4 / Math.sqrt(t_0) * (k_int * Math.log(- kr_5 / kr_4));
	y = 1 / Math.sqrt(g_0) * (ro - c_int);
}
// равновеликая коническая
function conEqualArea() {
	kr_1_tg = Math.cos(fi_tg) ** 2 * kr_5 + Math.sin(fi_tg) ** 2 / (1 - e_c2) ** 2;
	t_tg = Math.cos(fi_tg) ** 2 * t_0 + Math.sin(fi_tg) ** 2 / (1 - e_c2);
	c_int = Math.sin(fi_tg) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1_tg);
	c_int = c_int / Math.sqrt(- kr_4 * t_tg);
	c_int = k_int * Math.log(c_int);
	c_int += Math.sin(fi_tg) * Math.sqrt(kr_1_tg) / t_tg / Math.sqrt(t_0);
	c_int *= a ** 2 / 2 / Math.sqrt(t_0);
	ro = 2 * (c_int - ro) / alfa;
	ro = Math.sqrt(ro + L ** 2);
}
// равновеликие проекции (случай b = c)
function bc_mainEqualArea() {
	if (Math.cos(la) ** 2 < prec ** 3) { ro = b ** 2 * Math.sin(fi) }
	else {
		k_int = 1 / kr_3 * ((1 - e_c2) * kr_4 / Math.sqrt(kr_2) + Math.sqrt(kr_2) / (1 - e_c2) / t_0);
		ro = Math.sin(fi) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1);
		ro = k_int * Math.log(ro / Math.sqrt(- kr_4 * t));
		ro = Math.sin(fi) * Math.sqrt(kr_1) / t / Math.sqrt(t_0) + ro;
		ro = a ** 2 / 2 / Math.sqrt(t_0) * ro;
	}
}
// равновеликая азимутальная (случай b = c)
function bc_azimEqualArea() {
	if (Math.cos(la) ** 2 < prec ** 3) { c_int = b ** 2 }
	else {
		c_int = k_int * Math.log((Math.sqrt(kr_2) + Math.sqrt(t_0)) / Math.sqrt(- (1 - e_c2) * kr_4));
		c_int = a ** 2 / 2 / Math.sqrt(t_0) * (1 / Math.sqrt(t_0) + c_int);
	}
	ro = Math.sqrt(2 * (c_int.toFixed(dig + 1) - ro.toFixed(dig + 1)));
}
// равновеликая цилиндрическая (случай b = c)
function bc_cylEqualArea() {
	if (Math.cos(la) ** 2 < prec ** 3) { c_int = 0 }
	else { c_int = a ** 2 / 4 / Math.sqrt(t_0) * (k_int * Math.log(- kr_5 / kr_4)) }
	y = 1 / Math.sqrt(g_0) * (ro - c_int);		
}
// равновеликая цилиндрическая сферы
function sf_cylEqualArea() {
	y = a * Math.sin(fi);		
}
// равновеликая коническая (случай b = c)
function bc_conEqualArea() {
	if (Math.cos(la) ** 2 < prec ** 3) {
		c_int = b ** 2 * Math.sin(fi_tg);
		ro = 2 * (c_int.toFixed(dig + 1) - ro.toFixed(dig + 1)) / alfa;
		ro = Math.sqrt(ro + L ** 2);
	} else { conEqualArea() }
}

// проекции, сохраняющие длины вдоль меридианов
function mainEquidist() {
	r_0 = b / Math.sqrt(1 - e_b2 * Math.cos(la) ** 2);
	e_mer2 = 1 - c ** 2 / r_0 ** 2;
	e_mer = Math.sqrt(e_mer2);
	fi_1 = Math.atan(Math.tan(fi) / (1 - e_mer2));
	ro = calculEllInt3_2(r_0, e_mer2, fi_1);
}
// сохраняющая длины вдоль меридианов азимутальная
function azimEquidist() {
	ro = calculEllInt3_2(r_0, e_mer2, (Math.PI / 2)) - ro;
}
// сохраняющая длины вдоль меридианов цилиндрическая
function cylEquidist() {
	y = ro;
}
// сохраняющая длины вдоль меридианов коническая
function conEquidist() {
	ro = calculEllInt3_2(r_0, e_mer2, fi_1_tg) - ro + L;
}

// проекции меридианного сечения
function mainMerSec() {
	k_int = - (1 - e_c2) * kr_3 * Math.sqrt(t_0 / kr_2);
	ro = (Math.sin(fi) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1)) / Math.sqrt(- kr_4 * t);
	ro = Math.cos(fi) * Math.sqrt(kr_5) / (Math.sin(fi) / (1 - e_c2) + Math.sqrt(kr_1)) * ro ** k_int;
}
// азимутальная меридианного сечения
function azimMerSec() {
	c_int = (Math.sqrt(- kr_4 * (1 - e_c2)) / (Math.sqrt(kr_2) + Math.sqrt(t_0))) ** k_int;
	c_int = 2 * a / Math.sqrt((1 - e_c2) * kr_5) * c_int;
	ro = c_int * ro;
}
// цилиндрическая меридианного сечения
function cylMerSec() {
	c_int = - k_int / 2 * Math.log(- kr_5 / kr_4);
	y = Math.sqrt(g_0) * (- Math.log(ro) - c_int);
}
// коническая меридианного сечения
function conMerSec() {
	kr_1_tg = Math.cos(fi_tg) ** 2 * kr_5 + Math.sin(fi_tg) ** 2 / (1 - e_c2) ** 2;
	t_tg = Math.cos(fi_tg) ** 2 * t_0 + Math.sin(fi_tg) ** 2 / (1 - e_c2);
	c_int = (Math.sin(fi_tg) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1_tg)) / Math.sqrt(- kr_4 * t_tg);
	c_int = Math.cos(fi_tg) * Math.sqrt(kr_5) / (Math.sin(fi_tg) / (1 - e_c2) + Math.sqrt(kr_1_tg)) * c_int ** k_int;
	ro = (ro / c_int) ** alfa * L;
}
// проекции меридианного сечения (случай b = c)
function bc_mainMerSec() {
	k_int = e_c * Math.sqrt(t_0) * Math.cos(la);
	if (Math.cos(la) ** 2 < prec ** 3) { ro = Math.cos(fi) / (1 + Math.sin(fi)) }
	else {
		ro = (Math.sin(fi) / (1 - e_c2) * Math.sqrt(kr_2) + Math.sqrt(t_0 * kr_1)) / Math.sqrt(- kr_4 * t);
		ro = Math.cos(fi) * Math.sqrt(kr_5) / (Math.sin(fi) / (1 - e_c2) + Math.sqrt(kr_1)) * ro ** k_int;
	}
}
// азимутальная меридианного сечения (случай b = c)
function bc_azimMerSec() {
	if (Math.cos(la) ** 2 < prec ** 3) { c_int = 2 * a * Math.sqrt(1 - e_c2) }
	else {
		c_int = (Math.sqrt(- kr_4 * (1 - e_c2)) / (Math.sqrt(kr_2) + Math.sqrt(t_0))) ** k_int;
		c_int = 2 * a / Math.sqrt((1 - e_c2) * kr_5) * c_int;
	}
	ro = c_int * ro;
}
// цилиндрическая меридианного сечения (случай b = c)
function bc_cylMerSec() {
	if (Math.cos(la) ** 2 < prec ** 3) { c_int = 0 }
	else { c_int = - k_int / 2 * Math.log(- kr_5 / kr_4) }
	y = Math.sqrt(g_0) * (- Math.log(ro) - c_int);	
}
// коническая меридианного сечения (случай b = c)
function bc_conMerSec() {
	k_int = e_c * Math.sqrt(t_0) * Math.cos(la);
	if (Math.cos(la) ** 2 < prec ** 3) {
		c_int = Math.cos(fi_tg) / (1 + Math.sin(fi_tg));
		ro = (ro / c_int) ** alfa * L;
	} else { conMerSec() }
}

// проекции, сохраняющие угол между меридианом и параллелью
// азимутальная проекция, сохраняющая угол между меридианом и параллелью
function azimSavAngle() {
	kr_6 = Math.cos(fi) ** 2 + Math.sin(fi) ** 2 / (1 - e_c2);
	kr_7 = Math.cos(fi) ** 2 + Math.sin(fi) ** 2 / (1 - e_c2) ** 2;
	ro_1 = e_c * Math.sin(fi) + Math.sqrt(Math.cos(fi) ** 2 * (1 - e_c2) ** 2 + Math.sin(fi) ** 2);
	ro_1 = (ro_1 / e_c / Math.sqrt((2 - e_c2) * kr_6)) ** e_c;
	ro_1 = ro_1 * Math.cos(fi) / (Math.sin(fi) / (1 - e_c2) + Math.sqrt(kr_7));
	c_int = 2 * a / Math.sqrt(1 - e_c2) * (e_c * Math.sqrt((2 - e_c2) / (1 - e_c2)) / (e_c + 1)) ** e_c;
	ro_1 *= c_int;
	k_int = kr_7 - (2 - e_b2) / (1 - e_b2) * kr_6;
	if (k_int > 0) {
		ro_2 = (Math.sqrt(kr_1) - Math.sqrt(k_int)) * Math.sqrt(kr_6 / t) / (Math.sqrt(kr_7) - Math.sqrt(k_int));
		ro_2 = ro_2 ** (1 / (1 - e_c2) / Math.sqrt(k_int));
	} else if (k_int == 0) {
		ro_2 = Math.exp((1 / Math.sqrt(kr_7) - 1 / Math.sqrt(kr_1)) / (1 - e_c2));
	} else {
		c_int = Math.asin(2 * (1 - e_b2) * kr_7 / (2 - e_b2) / kr_6 - 1);
		ro_2 = Math.asin((1 - e_b2) * (kr_1 + kr_7) / (2 - e_b2) / t - kr_6 / t) - c_int;
		ro_2 = Math.exp(ro_2 / 2 / (1 - e_c2) / Math.sqrt(- k_int));
	}
	ro_2 = ro_2 * Math.exp((1 - e_b2) / (2 - e_b2) * (Math.sqrt(kr_7) - Math.sqrt(kr_1)));
	if (fi == Math.PI / 2) { ro_2 = 0 }
	else { ro_2 = ro_2 ** (- Math.sin(fi) / Math.cos(fi) ** 2) }
	ro = ro_1 * ro_2;
}
// цилиндрическая проекция, сохраняющая угол между меридианом и параллелью
function cylSavAngle_params() {
	c_int = 1 / e_b2 / (2 - e_b2);
	gaussWeights();
}
function cylSavAngle() {
	la_1 = Math.atan(Math.tan(la) / (1 - e_b2));
	var a_int, b_int, p_int, n_abr;
	a_int = 1 / e_b2;
	b_int = a_int * ((Math.cos(fi) * (1 - e_c2)) ** 2 + Math.sin(fi) ** 2) / (2 - e_b2) / Math.sin(fi) ** 2;
	p_int = a_int * (1 - e_c2 * Math.cos(fi) ** 2) / (1 - e_c2 * Math.cos(fi) ** 2 + (1 - e_b2) * Math.sin(fi) ** 2);
	if (fi != Math.PI / 2) {
		if (a_int > b_int) {
			k_int = (a_int - b_int) / (a_int - c_int);
			phi_i = Math.asin(Math.sqrt(c_int / b_int));
			ro_1 = calculEllInt1(phi_i, k_int) - calculEllInt2(phi_i, k_int);
			phi_i = Math.asin(Math.sqrt((c_int - Math.sin(la_1) ** 2) / (b_int - Math.sin(la_1) ** 2)));
			ro_1 -= calculEllInt1(phi_i, k_int) - calculEllInt2(phi_i, k_int);
			ro_1 *= 2 / (a_int - b_int) / Math.sqrt(a_int - c_int);
			ro_2 = Math.sqrt(c_int / b_int / a_int);
			ro_2 -= Math.sqrt((c_int - Math.sin(la_1) ** 2) / (a_int - Math.sin(la_1) ** 2) / (b_int - Math.sin(la_1) ** 2));
			ro_2 *= 2 / (a_int - c_int);
			ro_1 += ro_2;
		} else if (a_int < b_int) {
			a_int = b_int;
			b_int = 1 / e_b2;
			k_int = (a_int - b_int) / (a_int - c_int);
			phi_i = Math.asin(Math.sqrt(c_int / b_int));
			ro_1 = Math.sqrt(a_int - c_int) / (b_int - c_int) * calculEllInt2(phi_i, k_int);
			ro_1 -= calculEllInt1(phi_i, k_int) / Math.sqrt(a_int - c_int);
			phi_i = Math.asin(Math.sqrt((c_int - Math.sin(la_1) ** 2) / (b_int - Math.sin(la_1) ** 2)));
			ro_2 = Math.sqrt(a_int - c_int) / (b_int - c_int) * calculEllInt2(phi_i, k_int);
			ro_2 -= calculEllInt1(phi_i, k_int) / Math.sqrt(a_int - c_int);
			ro_1 -= ro_2;
			ro_1 *= 2 / (a_int - b_int);
		}
		n_abr = (p_int - b_int) / (p_int - c_int);
		if (n_abr > 0) {
			delta_1 = Math.sqrt(n_abr / (1 - n_abr) / (k_int - n_abr));
			eps = Math.asin(Math.sqrt(n_abr / k_int));
			beta_y = Math.PI / 2 * calculEllInt1(eps, k_int) / calculEllInt1(Math.PI / 2, k_int);
			q_y = Math.E ** (-1 * Math.PI * calculEllInt1(Math.PI / 2, 1 - k_int) / calculEllInt1(Math.PI / 2, k_int));
			phi_i = Math.asin(Math.sqrt(c_int / b_int));
			ro_2 = 2 * (c_int - b_int) / (p_int - b_int) / (p_int - c_int) / Math.sqrt(a_int - c_int);
			ro_2 *= calculEllInt3_hyp(phi_i, k_int);
			ro_2 += 2 / (p_int - b_int) / Math.sqrt(a_int - c_int) * calculEllInt1(phi_i, k_int);
			phi_i = Math.asin(Math.sqrt((c_int - Math.sin(la_1) ** 2) / (b_int - Math.sin(la_1) ** 2)));
			ro = 2 * (c_int - b_int) / (p_int - b_int) / (p_int - c_int) / Math.sqrt(a_int - c_int);
			ro *= calculEllInt3_hyp(phi_i, k_int);
			ro += 2 / (p_int - b_int) / Math.sqrt(a_int - c_int) * calculEllInt1(phi_i, k_int);
			ro_2 -= ro;
		} else if (n_abr < 0) {
			phi_i = Math.asin(Math.sqrt(c_int / b_int));
			ro_2 = 2 * (c_int - b_int) / (p_int - b_int) / (p_int - c_int) / Math.sqrt(a_int - c_int);
			ro_2 *= calculEllInt3_krugIV(phi_i, n_abr, k_int);
			ro_2 += 2 / (p_int - b_int) / Math.sqrt(a_int - c_int) * calculEllInt1(phi_i, k_int);
			phi_i = Math.asin(Math.sqrt((c_int - Math.sin(la_1) ** 2) / (b_int - Math.sin(la_1) ** 2)));
			ro = 2 * (c_int - b_int) / (p_int - b_int) / (p_int - c_int) / Math.sqrt(a_int - c_int);
			ro *= calculEllInt3_krugIV(phi_i, n_abr, k_int);
			ro += 2 / (p_int - b_int) / Math.sqrt(a_int - c_int) * calculEllInt1(phi_i, k_int);
			ro_2 -= ro;
		} else {
			phi_i = Math.asin(Math.sqrt(c_int / b_int));
			ro_2 = Math.sqrt(a_int - c_int) / (b_int - c_int) * calculEllInt2(phi_i, k_int);
			ro_2 -= calculEllInt1(phi_i, k_int) / Math.sqrt(a_int - c_int);
			phi_i = Math.asin(Math.sqrt((c_int - Math.sin(la_1) ** 2) / (b_int - Math.sin(la_1) ** 2)));
			ro = Math.sqrt(a_int - c_int) / (b_int - c_int) * calculEllInt2(phi_i, k_int);
			ro -= calculEllInt1(phi_i, k_int) / Math.sqrt(a_int - c_int);
			ro_2 -= ro;
			ro_2 *= 2 / (a_int - b_int);
		}
		ro_2 *= (1 - e_c2) / e_b2 / (1 - e_c2 * Math.cos(fi) ** 2 + (1 - e_b2) * Math.sin(fi) ** 2);
		ro = (ro_1 / e_b2 - ro_2) / (2 - e_b2) / Math.sqrt(e_b2 * Math.sin(fi) ** 2);
		alfa = ro_1;
		ro *= a * (1 - e_b2) * (1 - e_c2) * Math.cos(fi) ** 2 / 2 / Math.sin(fi);
	}
	kr_6 = Math.cos(fi) ** 2 + Math.sin(fi) ** 2 / (1 - e_c2);
	kr_7 = Math.cos(fi) ** 2 + Math.sin(fi) ** 2 / (1 - e_c2) ** 2;
	ro_1 = e_c * Math.sin(fi) + Math.sqrt(Math.cos(fi) ** 2 * (1 - e_c2) ** 2 + Math.sin(fi) ** 2);
	ro_1 = (ro_1 / e_c / Math.sqrt((2 - e_c2) * kr_6)) ** e_c;
	ro_1 *= Math.cos(fi) / (Math.sin(fi) / (1 - e_c2) + Math.sqrt(kr_7));
	ro_1 /= ((1 - e_c2) / e_c / Math.sqrt(2 - e_c2)) ** e_c;
	ro_1 = - Math.log(ro_1) * a;
	if (fi == Math.PI / 2) { ro = ro_1 } else { ro += ro_1 }
	if (fi == 0) { y = 0 } else { y = ro }
}

// азимутальные проекции
function azimParams() {
	la_0 = Math.PI * document.getElementById("lambda_00").value / 180;
	fi_0 = Number(document.getElementById("phi_00").value);
}
function mainAzim() {
	delta = la_old - la_0;
	// console.log(ro);
	x = ro * Math.sin(delta);
	y = - ro * fi_0 * Math.cos(delta);
}
// цилиндрические проекции
function mainCyl() {
	la_1 = Math.atan(Math.tan(la) / (1 - e_b2));
	x = calculEllInt3_2(a, e_b2, la_1);
	x *= Math.sign(Math.tan(Math.abs(la_old)));
	x += 2 * Math.ceil((Math.abs(la_old) - Math.PI / 2) / Math.PI) * calculEllInt3_2(a, e_b2, Math.PI / 2);
	x *= Math.sign(la_old);
	// x = alfa;
	y *= Math.sign(fi_old);
}
// конические проекции
function conicParams() {
	la_0 = Math.PI * document.getElementById("lambda_0").value / 180;
	fi_0 = Math.PI * document.getElementById("phi_0").value / 180;
	z_1 = Math.cos(fi_0) ** 2 * (Math.cos(la_0) ** 2 + Math.sin(la_0) ** 2 / (1 - e_b2));
	z_1 += Math.sin(fi_0) ** 2 / (1 - e_c2);
	z_1 = a / Math.sqrt(z_1) * Math.sin(Math.abs(fi_0));
	// z_1 = a / Math.sqrt(z_1) * Math.sin(fi_0);
	fi_0 = 2 * (fi_0 >= 0) - 1;
	z_0 = c ** 2 / z_1;
	// fi_orig = Math.PI * document.getElementById("phi_orig").value / 180;
	fi_orig = 0;
	// вычисление ro_orig
	fi = fi_orig;
	la_old = la_0;
	calcul_la090();
	initParams();
	gaussWeights();
	conicVarParams();
	if (Proj.number / 3 == 1) {
		mainEqualArea();
		conEqualArea();
	} else if (Proj.number / 3 == 2) {
		mainEquidist();
		conEquidist();
	} else {
		mainMerSec();
		conMerSec();
	}
	ro_orig = ro;
}
function conicVarParams() {
	r_0 = b / Math.sqrt(1 - e_b2 * Math.cos(la) ** 2);
	e_mer2 = 1 - c ** 2 / r_0 ** 2;
	r_1 = r_0 * Math.sqrt(1 - z_1 ** 2 / c ** 2);
	L = Math.sqrt(r_1 ** 2 + (z_0 - z_1) ** 2);
	fi_tg = Math.atan(z_1 / r_1);
	fi_1_tg = Math.atan(Math.tan(fi_tg) / (1 - e_mer2));
	k_r = e_b2 * Math.sin(la) * Math.cos(la) / (1 - e_b2 * Math.cos(la) ** 2);
	alfa = alpha(la);
	delta = gaussQuadFormula(la_0, la_old, "delta");
}
function alpha(la) {
	var sB = b / Math.sqrt(1 - e_b2 * Math.cos(la) ** 2);
	sB *= Math.sqrt(1 - z_1 ** 2 / c ** 2);
	var cB = (z_0 - z_1) ** 2 / (sB ** 2 + (z_0 - z_1) ** 2);
	sB = sB / Math.sqrt(sB ** 2 + (z_0 - z_1) ** 2);
	return sB * Math.sqrt(1 + cB * (e_b2 * Math.sin(2 * la) / 2 / (1 - e_b2 * Math.cos(la) ** 2)) ** 2);
}
function mainCon() {
	x = ro * Math.sin(delta);
	// x = ro;
	y = fi_0 * (ro_orig - ro * Math.cos(delta));
	// y = Math.cos(delta);
}

// равноугольная проекция Якоби
function jacobiParams() {
	k_12_x = (a ** 2 - b ** 2) * c ** 2 / (a ** 2 - c ** 2) / b ** 2;
	k_2_x = (a ** 2 - b ** 2) / (a ** 2 - c ** 2);
	k_12_y = (b ** 2 - c ** 2) * a ** 2 / (a ** 2 - c ** 2) / b ** 2;
	k_2_y = (b ** 2 - c ** 2) / (a ** 2 - c ** 2);
	eps = Math.asin(b / a);
	delta_1 = b * Math.sqrt(a ** 2 - c ** 2) / (a ** 2 - b ** 2);
	delta_2 = b * Math.sqrt(a ** 2 - c ** 2) / (b ** 2 - c ** 2);
	beta_x = Math.PI / 2 * calculEllInt1(eps, 1 - k_12_x) / calculEllInt1(Math.PI / 2, k_12_x);
	beta_y = Math.PI / 2 * calculEllInt1(eps, k_12_y) / calculEllInt1(Math.PI / 2, k_12_y);
	q_x = Math.E ** (-1 * Math.PI * calculEllInt1(Math.PI / 2, 1 - k_12_x) / calculEllInt1(Math.PI / 2, k_12_x));
	q_y = Math.E ** (-1 * Math.PI * calculEllInt1(Math.PI / 2, 1 - k_12_y) / calculEllInt1(Math.PI / 2, k_12_y));
	mu = calculSum_mu1(q_x, beta_x) / (1 + 2 * calculSum_mu2(q_x, beta_x));
	p3_90 = calculEllInt2(Math.PI / 2, k_12_y) * calculEllInt1(eps, k_12_y);
	p3_90 = calculEllInt2(eps, k_12_y) * calculEllInt1(Math.PI / 2, k_12_y) - p3_90;
	p3_90 = calculEllInt1(Math.PI / 2, k_12_y) + delta_1 * p3_90;
	u = a ** 2;
	v = b ** 2;
	jacobi_x();
	jacobi_y();
	x90 = x;
	y90 = y;
}
function jacobi_uv() {
	r = Math.cos(fi) ** 2 * Math.cos(la) ** 2 / a ** 2 + Math.cos(fi) ** 2 * Math.sin(la) ** 2 / b ** 2;
	r = Math.sqrt(1 / (r + Math.sin(fi) ** 2 / c ** 2));
	x = r * Math.cos(fi) * Math.cos(la);
	y = r * Math.cos(fi) * Math.sin(la);
	z = r * Math.sin(fi);
	p_eq = x ** 2 + y ** 2 + z ** 2 - a ** 2 - b ** 2 - c ** 2;
	q_eq = b ** 2 * (a ** 2 + c ** 2) + a ** 2 * c ** 2;
	q_eq = q_eq - x ** 2 * (b ** 2 + c ** 2) - y ** 2 * (a ** 2 + c ** 2) - z ** 2 * (a ** 2 + b ** 2);
	u = (p_eq - Math.sqrt(p_eq ** 2 - 4 * q_eq)) / (-2);
	v = (p_eq + Math.sqrt(p_eq ** 2 - 4 * q_eq)) / (-2);
}
function jacobi_x() {
	if ((u - b ** 2) < 0) { x = 0 } else {
		phi_i = Math.sqrt((a ** 2 - c ** 2) * (u - b ** 2) / (a ** 2 - b ** 2) / (u - c ** 2));
		if (phi_i > 1) { phi_i = 1 }
		phi_i = Math.asin(phi_i);
		x = (b ** 2 - c ** 2) * calculEllInt3_krug(phi_i, k_12_x) + c ** 2 * calculEllInt1(phi_i, k_12_x);
		x *= 2 / b / Math.sqrt(a ** 2 - c ** 2);
		x *= Math.sqrt(a ** 2 - b ** 2) / 2;
	}
}
function jacobi_x_real() {
	// if (la_old < 0) {
		// if (Math.abs(la_old + Math.PI) < Math.PI / 2) { x -= 2 * x90 }
		// else { x = -x }
	// } else if (Math.abs(la_old - Math.PI) < Math.PI / 2) { x = 2 * x90 - x }
	if (Math.cos(la_old) < 0) { x = 2 * x90 - x }
}
function jacobi_y() {
	if ((b ** 2 - v) < 0) { phi_i = 0 }
	else { phi_i = Math.sqrt((a ** 2 - c ** 2) * (b ** 2 - v) / (b ** 2 - c ** 2) / (a ** 2 - v)) }
	if (phi_i > 1) { phi_i = 1 }
	phi_i = Math.asin(phi_i);
	y = a ** 2 * (calculEllInt1(Math.PI / 2, k_12_y) - calculEllInt1(phi_i, k_12_y));
	y += (b ** 2 - a ** 2) * (p3_90 - calculEllInt3_hyp(phi_i, k_12_y));
	y *= 2 / b / Math.sqrt(a ** 2 - c ** 2);
	y *= Math.sqrt(a ** 2 - b ** 2) / 2;
}
function jacobi_y_real() {
	// if (Math.abs(la_old) > Math.PI ) { y = 2 * y90 - y }
	if (Math.sin(la_old) < 0) { y = 2 * y90 - y }
	if (fi_old < 0) { y = -y }
}