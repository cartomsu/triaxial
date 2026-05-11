// эллиптический интеграл 1-го рода
function calculEllInt1(phi, k2) {
	var elem_int, mnoj, a_n, e_int, n;
	elem_int = prec + 1;
	mnoj = 0.5;
	a_n = phi;
	e_int = a_n;
	n = 1;
	while (Math.abs(elem_int) > prec ** 3) {
		a_n = (2 * n - 1) / (2 * n) * a_n - Math.cos(phi) * (Math.sin(phi)) ** (2 * n - 1) / 2 / n;
		elem_int = mnoj * a_n * k2 ** n;
		e_int += elem_int;
		n++;
		mnoj *= (2 * n - 1) / 2 / n;
	}
	return e_int;
}
// эллиптический интеграл 2-го рода
function calculEllInt2(phi, k2) {
	var elem_int, mnoj, a_n, e_int, n;
	elem_int = prec + 1;
	mnoj = 0.5;
	a_n = phi;
	e_int = a_n;
	n = 1;
	while (Math.abs(elem_int) > prec ** 3) {
		a_n = (2 * n - 1) / (2 * n) * a_n - Math.cos(phi) * (Math.sin(phi)) ** (2 * n - 1) / 2 / n;
		elem_int = mnoj * a_n * k2 ** n;
		e_int -= elem_int;
		n++;
		mnoj *= (2 * n - 3) / 2 / n;
	}
	return e_int;
}
// эллиптический интеграл 3-го рода (частный случай)
function calculEllInt3_2(arg_a, arg_e, arg_lf) {
	var elem_int, mnoj, a_n, e_int, n;
	elem_int = prec / arg_a + 1;
	mnoj = 0.5;
	a_n = arg_lf;
	e_int = a_n;
	n = 1;
	while (Math.abs(elem_int) > prec ** 2 / arg_a) {
		a_n = (2 * n - 1) / (2 * n) * a_n - Math.cos(arg_lf) * (Math.sin(arg_lf)) ** (2 * n - 1) / 2 / n;
		elem_int = mnoj * a_n * arg_e ** n;
		e_int -= elem_int;
		n++;
		mnoj *= (2 * n - 3) / 2 / n;
	}
	e_int = arg_a * (e_int - arg_e * Math.cos(arg_lf) * Math.sin(arg_lf) / Math.sqrt(1 - arg_e * Math.sin(arg_lf) ** 2));
	return e_int;
}
// эллиптический интеграл 3-го рода (круговой случай III)
function calculEllInt3_krug(phi, m) {
	var lambda;
	nu = Math.PI / 2 * calculEllInt1(phi, m) / calculEllInt1(Math.PI / 2, m);
	lambda = Math.atan((Math.E ** beta_x - Math.E ** (- beta_x)) / (Math.E ** beta_x + Math.E ** (- beta_x)) * Math.tan(nu));
	lambda += 2 * calculSum_lambda(q_x, beta_x, nu);
	return delta_2 * (lambda - 4 * mu * nu);
}
// эллиптический интеграл 3-го рода (круговой случай IV)
function calculEllInt3_krugIV(phi, n, m) {
	var N_abr, p_2;
	N_abr = (m - n) / (1 - n);
	p_2 = Math.sqrt(- n / (1 - n) * (m - n));
	delta_2 = Math.sqrt(N_abr / (1 - N_abr) / (N_abr - m));
	eps = Math.asin(Math.sqrt((1 - N_abr) / (1 - m)));
	beta_x = Math.PI / 2 * calculEllInt1(eps, 1 - m) / calculEllInt1(Math.PI / 2, m);
	q_x = Math.E ** (-1 * Math.PI * calculEllInt1(Math.PI / 2, 1 - m) / calculEllInt1(Math.PI / 2, m));
	mu = calculSum_mu1(q_x, beta_x) / (1 + 2 * calculSum_mu2(q_x, beta_x));
	var res = Math.sqrt((1 - N_abr) * (1 - m / N_abr)) * calculEllInt3_krug(phi, m);
	res += m / p_2 * calculEllInt1(phi_i, m);
	res += Math.atan(p_2 / 2 * Math.sin(2 * phi) / Math.sqrt(1 - m * Math.sin(phi) ** 2));
	res /= Math.sqrt((1 - n) * (1 - m / n));
	return res;
}
// эллиптический интеграл 3-го рода (гиперболический случай I)
function calculEllInt3_hyp(phi, m) {
	var lambda;
	nu = Math.PI / 2 * calculEllInt1(phi, m) / calculEllInt1(Math.PI / 2, m);
	lambda = nu / Math.tan(beta_y) + 4 * nu * calculSum_y1(q_y, beta_y);
	lambda -= 2 * calculSum_y2(q_y, beta_y);
	return delta_1 * lambda;
}
// суммы рядов для эллиптического интеграла 3-го рода
function calculSum_mu1(q, beta) {
	var elem_sum, sum, s;
	elem_sum = q * (Math.E ** (2 * beta) - Math.E ** (- 2 * beta)) / 2;
	sum = elem_sum;
	s = 2;
	while (Math.abs(elem_sum) > prec ** 3) {
		elem_sum = s * q ** (s ** 2) * (Math.E ** (2 * s * beta) - Math.E ** (- 2 * s * beta)) / 2;
		sum += elem_sum;
		s++;
	}
	return sum;
}
function calculSum_mu2(q, beta) {
	var elem_sum, sum, s;
	elem_sum = q * (Math.E ** (2 * beta) + Math.E ** (- 2 * beta)) / 2;
	sum = elem_sum;
	s = 2;
	while (Math.abs(elem_sum) > prec ** 3) {
		elem_sum = q ** (s ** 2) * (Math.E ** (2 * s * beta) + Math.E ** (- 2 * s * beta)) / 2;
		sum += elem_sum;
		s++;
	}
	return sum;
}
function calculSum_lambda(q, beta, nu) {
	var elem_sum, sum, s;
	elem_sum = q ** 2 / (1 - q ** 2) * Math.sin(2 * nu) * (Math.E ** (2 * beta) - Math.E ** (- 2 * beta)) / 2;
	sum = elem_sum;
	s = 2;
	while (Math.abs(elem_sum) > prec ** 3) {
		elem_sum = (-1) ** (s - 1) / s * q ** (2 * s) / (1 - q ** (2 * s)) * Math.sin(2 * s * nu);
		elem_sum = elem_sum * (Math.E ** (2 * s * beta) - Math.E ** (- 2 * s * beta)) / 2;
		sum += elem_sum;
		s++;
	}
	return sum;
}
function calculSum_y1(q, beta) {
	var elem_sum, sum, s;
	elem_sum = q ** 2 * Math.sin(2 * beta) / (1 - 2 * q ** 2 * Math.cos(2 * beta) + q ** 4);
	// elem_sum = q ** 2 * Math.sin(2 * beta) / (1 - q ** 2);
	sum = elem_sum;
	s = 2;
	while (Math.abs(elem_sum) > prec ** 3) {
		elem_sum = q ** (2 * s) * Math.sin(2 * beta) / (1 - 2 * q ** (2 * s) * Math.cos(2 * beta) + q ** (4 * s));
		// elem_sum = q ** (2 * s) * Math.sin(2 * s * beta) / (1 - q ** (2 * s));
		sum += elem_sum;
		s++;
	}
	return sum;
}
function calculSum_y2(q, beta) {
	var elem_sum, sum, s;
	elem_sum = q / (1 - q ** 2) * Math.sin(2 * nu) * Math.sin(2 * beta);
	sum = elem_sum;
	s = 2;
	while (Math.abs(elem_sum) > prec ** 3) {
		elem_sum = q ** s / s / (1 - q ** (2 * s)) * Math.sin(2 * s * nu) * Math.sin(2 * s * beta);
		sum += elem_sum;
		s++;
	}
	return sum;
}
// квадратурная формула Гаусса
function gaussWeights() {
	x13 = 0.774596669241;
	x25 = 0.538469310106;
	x15 = 0.906179845939;
	w13 = 0.555555555556;
	w23 = 0.888888888889;
	// w25 = 0.478658670499; ошибка
	w25 = 0.478628670499;
	w15 = 0.236926885056;
	w35 = 0.568888888889;
}
function gaussQuadFormula(a_int, b_int, arg) {
	var a_new, b_new;
	var sum3, sum5;
	var gauss = 0;
	var y33, y13, y23, y45, y55, y15, y25, y35;
	a_new = a_int;
	b_new = b_int;
	var ga = {};
	var condiz2;
	if (arg == "delta") { ga.integFun = function(la) { return alpha(la); }; }
	else { ga.integFun = function(la) { return intSavAngle(la); }; }
	do {
		j = 2;
		do {
			y33 = (b_new - a_new) / 2 * x13 + b_new / 2 + a_new / 2;
			y13 = (a_new - b_new) / 2 * x13 + b_new / 2 + a_new / 2;
			y23 = b_new / 2 + a_new / 2;
			y45 = (b_new - a_new) / 2 * x25 + b_new / 2 + a_new / 2;
			y55 = (b_new - a_new) / 2 * x15 + b_new / 2 + a_new / 2;
			y15 = (a_new - b_new) / 2 * x15 + b_new / 2 + a_new / 2;
			y25 = (a_new - b_new) / 2 * x25 + b_new / 2 + a_new / 2;
			y35 = b_new / 2 + a_new / 2;
			sum3 = (w13 * ga.integFun(y13) + w23 * ga.integFun(y23) + w13 * ga.integFun(y33)) * (b_new - a_new) / 2;
			sum5 = (w15 * ga.integFun(y15) + w25 * ga.integFun(y25) + w35 * ga.integFun(y35)) * (b_new - a_new) / 2;
			sum5 += (w25 * ga.integFun(y45) + w15 * ga.integFun(y55)) * (b_new - a_new) / 2;
			// если:
			// 1) разность s5 и s3 больше, чем долька от s5,
			// 2) текущий отрезок больше, чем долька от исходного,
			// то делим дальше
			condiz2 = Math.abs(b_new - a_new) > prec ** 2 * Math.abs(b_int - a_int);
			if (Math.abs(sum5 - sum3) >= 0.001 * prec * Math.abs(sum5) && condiz2) {
				b_new = (b_new + a_new) / 2;
			// иначе переходим к следующей части исходного отрезка
			} else {
				j = 2;
				gauss += sum5;
				a_new = b_new;
				b_new = b_int; 
			}
		} while (j < 2);
	// заканчиваем расчёты, если начало текущего отрезка очень близко к концу исходного
	} while (Math.abs(a_new - b_int) > prec ** 3);
	return gauss;
}