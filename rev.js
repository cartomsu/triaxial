// обратный пересчёт
function calculate_lafiAzim() {
	var ro_max, ro_new, m = Math.PI;
	ro_new = Math.sqrt(x_old ** 2 + y_old ** 2);
	Proj.recalcul();
	ro_max = ro;
	// console.log(ro_max);
	if ((ro_max - ro_new) <= prec / 2) {
		fi = - Math.PI / 2;
	} else if (ro_new <= prec / 2) {
		fi = Math.PI / 2;
	} else {
		fi = 0;
		initParams();
		Proj.recalcul();
		while (Math.abs(ro_new - ro) >= 1 / 10 ** dig) {
			fi -= ((ro_new > ro) - 0.5) * m;
			m /= 2;
			initParams();
			Proj.recalcul();
		}
	}
	la = 180 / Math.PI * la_old;
	fi = 180 / Math.PI * fi * fi_0;
}
function calculate_lafiConic() {
	var delta_new, delta180, ro_max, ro_new, m = Math.PI / 2;
	delta_new = delta;
	// console.log(delta_new);
	la_old = la_0;
	delta = 0;
	while (Math.abs(delta_new - delta) >= prec / 200) {
		la_old += ((delta_new > delta) - 0.5) * m;
		m /= 2;
		delta = gaussQuadFormula(la_0, la_old, "delta");
	}
	calcul_la090();
	
	m = Math.PI / 2;
	ro_new = Math.sqrt(x_old ** 2 + (ro_orig - y_old) ** 2);
	initParams();
	Proj.recalcul();
	ro_max = ro;
	if ((ro_max - ro_new) <= prec / 2) {
		fi = - Math.PI / 2;
	} else {
		fi = 0;
		initParams();
		Proj.recalcul();
		while (Math.abs(ro_new - ro) >= 1 / 10 ** (1 + dig)) {
			fi -= ((ro_new > ro) - 0.5) * m;
			m /= 2;
			initParams();
			Proj.recalcul();
		}
	}
	la = 180 / Math.PI * la_old;
	fi = 180 / Math.PI * fi * fi_0;
}
function calculate_lafi() {
	var n, x_new, y_new, m = Math.PI / 2;
	x_new = Math.abs(x_old);
	n = Math.ceil(x_new / x90);
	x_new = (n % 2 == 0) ? (n * x90 - x_new) : (x_new - (n - 1) * x90);
	if (Math.abs(x90 - x_new) <= prec / 2) {
		la = Math.PI / 2;
		la_old = la;
		initParams();
		Proj.recalcul();
	} else if (x_new <= prec / 2) {
		la = 0;
		la_old = la;
		initParams();
		Proj.recalcul();
	} else {
		la = m;
		do {
			la_old = la;
			initParams();
			Proj.recalcul();
			la += ((x_new > x) - 0.5) * m;
			m /= 2;
		} while (Math.abs(x_new - x) >= 1 / 10 ** dig);
	}
	m = Math.PI / 2;
	y90 = y;
	y_new = Math.abs(y_old);
	if (Math.abs(y90 - y_new) <= prec / 2) {
		fi = Math.PI / 2;
	} else {
		fi = m;
		do {
			fi_old = fi;
			initParams();
			Proj.recalcul();
			fi += ((y_new > y) - 0.5) * m;
			m /= 2;
		} while (Math.abs(y_new - y) >= 1 / 10 ** dig);
	}
	la = 180 / Math.PI * la;
	la = (n % 2 == 0) ? (n * 90 - la) : (la + (n - 1) * 90);
	if (x_old != 0) { la *= Math.abs(x_old) / x_old }
	fi = 180 / Math.PI * fi;
	if (y_old != 0) { fi *= Math.abs(y_old) / y_old }
}
function calculate_lafiJacobi() {
	var n, x_new, y_new, m = a ** 2 - b ** 2;
	x_new = Math.abs(x_old);
	if (x_new > x90) { x_new = 2 * x90 - x_new }
	if ((x90 - x_new) <= prec / 2) {
		u = a ** 2;
	} else if ((x90 - x_new) >= x90 - prec / 2) {
		u = b ** 2;
	} else {
		u = a ** 2;
		do {
			jacobi_x();
			u += ((x_new > x) - 0.5) * m;
			m /= 2;
		} while (Math.abs(x_new - x) >= 1 / 10 ** dig);
	}
	m = b ** 2 - c ** 2;
	y_new = Math.abs(y_old);
	if (y_new > y90) { y_new = 2 * y90 - y_new }
	if ((y90 - y_new) <= prec / 2) {
		v = b ** 2;
	} else if ((y90 - y_new) >= y90 - prec / 2) {
		v = c ** 2;
	} else {
		v = b ** 2;
		do {
			jacobi_y();
			v += ((y_new > y) - 0.5) * m;
			m /= 2;
		} while (Math.abs(y_new - y) >= 1 / 10 ** dig);
	}
	z = c * Math.sqrt((c ** 2 - u) * (c ** 2 - v) / (c ** 2 - b ** 2) / (c ** 2 - a ** 2));
	y = b * Math.sqrt((b ** 2 - u) * (b ** 2 - v) / (b ** 2 - c ** 2) / (b ** 2 - a ** 2));
	x = a * Math.sqrt((a ** 2 - u) * (a ** 2 - v) / (a ** 2 - c ** 2) / (a ** 2 - b ** 2));
	la = Math.atan2(y, x);
	fi = Math.asin(z / Math.sqrt(x ** 2 + y ** 2 + z ** 2));
	la = 180 / Math.PI * la;
	if (Math.abs(x_old) > x90) { la = 180 - la }
	if (Math.abs(y_old) > y90) { la = 360 - la }
	if (x_old != 0) { la *= Math.abs(x_old) / x_old }
	fi = 180 / Math.PI * fi;
	if (y_old != 0) { fi *= Math.abs(y_old) / y_old }
}