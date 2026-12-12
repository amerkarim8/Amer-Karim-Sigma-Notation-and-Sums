(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Sigma = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function num(v, name) {
    if (typeof v !== 'number' || !isFinite(v)) throw new Error('قيمة غير صالحة: ' + name);
    return v;
  }

  function terms(n, name) {
    if (!Number.isInteger(n) || n < 1) throw new Error((name || 'عدد الحدود') + ' لازم يكون عدد صحيح أكبر من صفر');
    return n;
  }

  function addTerms(first, step, n) {
    var total = 0, i;
    for (i = 0; i < n; i++) total += first + i * step;
    return total;
  }

  function arithmetic(first, difference, n) {
    num(first, 'الحد الأول'); num(difference, 'الفرق');
    terms(n);
    var last = first + (n - 1) * difference;
    var sum = n * (first + last) / 2;
    return { sum: sum, last: last, count: n, check: addTerms(first, difference, n), first: first, difference: difference };
  }

  function geometric(first, ratio, n) {
    num(first, 'الحد الأول'); num(ratio, 'الأساس');
    terms(n);
    var last = first * Math.pow(ratio, n - 1);
    var sum;
    if (ratio === 1) sum = first * n;
    else sum = first * (1 - Math.pow(ratio, n)) / (1 - ratio);
    var check = 0, i;
    for (i = 0; i < n; i++) check += first * Math.pow(ratio, i);
    return { sum: sum, last: last, count: n, check: check, first: first, ratio: ratio, ratioIsOne: ratio === 1 };
  }

  function infiniteGeometric(first, ratio) {
    num(first, 'الحد الأول'); num(ratio, 'الأساس');
    if (Math.abs(ratio) >= 1) throw new Error('المجموع اللانهائي ليه قيمة لما يكون |الأساس| أصغر من واحد');
    return { sum: first / (1 - ratio), first: first, ratio: ratio };
  }

  // the three standard sums, each against adding the terms one by one
  function standardSums(n) {
    terms(n);
    var k = n * (n + 1) / 2;
    var k2 = n * (n + 1) * (2 * n + 1) / 6;
    var k3 = Math.pow(n * (n + 1) / 2, 2);
    var checkK = 0, checkK2 = 0, checkK3 = 0, i;
    for (i = 1; i <= n; i++) { checkK += i; checkK2 += i * i; checkK3 += i * i * i; }
    return {
      n: n,
      sumK: k, sumK2: k2, sumK3: k3,
      checkK: checkK, checkK2: checkK2, checkK3: checkK3,
      diffK: Math.abs(k - checkK), diffK2: Math.abs(k2 - checkK2), diffK3: Math.abs(k3 - checkK3)
    };
  }

  return {
    arithmetic: arithmetic,
    geometric: geometric,
    infiniteGeometric: infiniteGeometric,
    standardSums: standardSums
  };
}));
