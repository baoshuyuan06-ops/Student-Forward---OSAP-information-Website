/* ==========================================================================
   Student Forward — OSAP 2026
   Charts (ECharts 5.5.1, local copy in JS/echarts.min.js)
   ========================================================================== */

(function () {
  'use strict';

  if (typeof echarts === 'undefined') return;

  var C = {
    navy: '#1f2c49',
    navySoft: '#4a5c80',
    red: '#b23a2a',
    redSoft: '#d07a63',
    grid: '#ece7dc',
    axis: '#d8d2c4',
    muted: '#5c5a55',
    ink: '#1b1c2b',
    cream: '#f4f1e8'
  };

  var FONT = "'Inter', 'Segoe UI', Arial, sans-serif";
  var charts = [];

  function init(id, option) {
    var el = document.getElementById(id);
    if (!el) return null;
    var chart = echarts.init(el, null, { renderer: 'svg' });
    chart.setOption(option);
    charts.push(chart);
    return chart;
  }

  function baseTooltip(extra) {
    var opt = {
      backgroundColor: '#1d2a44',
      borderWidth: 0,
      padding: [10, 13],
      textStyle: { color: '#ffffff', fontSize: 12, fontFamily: FONT },
      extraCssText: 'border-radius:8px;box-shadow:0 8px 24px rgba(22,30,50,.22);'
    };
    if (extra) {
      for (var k in extra) opt[k] = extra[k];
    }
    return opt;
  }

  function axisCommon() {
    return {
      axisLine: { lineStyle: { color: C.axis, width: 1 } },
      axisTick: { show: false },
      axisLabel: { color: C.muted, fontSize: 11.5, fontFamily: FONT, margin: 12 }
    };
  }

  /* ------------------------------------------------------------------------
     1. Application Volume — Ontario students receiving Canada Student Loans
     Source: ESDC CSFA Annual Reports 2021–22 to 2024–25 (Table 2A)
     ------------------------------------------------------------------------ */

  function initAll() {
    if (charts.length) return;

  var volumeYears = ['2019–20', '2020–21', '2021–22', '2022–23', '2023–24', '2024–25'];
  var volumeData = [388703, 343144, 315877, 310924, 377860, 436277];

  init('chartVolume', {
    animationDuration: 900,
    animationEasing: 'cubicOut',
    grid: { left: 6, right: 12, top: 34, bottom: 4, containLabel: true },
    tooltip: baseTooltip({
      trigger: 'axis',
      axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(29,42,68,0.05)' } },
      formatter: function (params) {
        var p = params[0];
        return '<span style="opacity:.75">' + p.name + '</span><br><b style="font-size:14px">' +
          p.value.toLocaleString('en-US') + '</b> students';
      }
    }),
    xAxis: Object.assign({
      type: 'category',
      data: volumeYears
    }, axisCommon(), {
      axisLabel: { color: C.muted, fontSize: 11.5, fontFamily: FONT, margin: 12, interval: 0 }
    }),
    yAxis: {
      type: 'value',
      min: 0,
      max: 500000,
      interval: 100000,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: C.muted,
        fontSize: 11,
        fontFamily: FONT,
        formatter: function (v) { return (v / 1000) + 'k'; }
      },
      splitLine: { lineStyle: { color: C.grid, width: 1 } }
    },
    series: [{
      type: 'bar',
      data: volumeData.map(function (v, i) {
        return {
          value: v,
          itemStyle: {
            color: i === volumeData.length - 1 ? C.red : C.navy,
            borderRadius: [6, 6, 0, 0]
          }
        };
      }),
      barWidth: '46%',
      label: {
        show: true,
        position: 'top',
        distance: 7,
        color: C.ink,
        fontSize: 11,
        fontWeight: 600,
        fontFamily: FONT,
        formatter: function (p) { return (p.value / 1000).toFixed(1) + 'k'; }
      },
      emphasis: {
        itemStyle: { color: C.red }
      }
    }]
  });

  /* ------------------------------------------------------------------------
     2. Average Award — average OSG per full-time recipient (real 2026–27 $)
     Source: FAO Ontario 2026 Spending Plan Review, Figures 4.4 & 4.5
     ------------------------------------------------------------------------ */

  var awardYears = ['2017–18', '2018–19', '2019–20', '2020–21', '2021–22', '2022–23',
    '2023–24', '2024–25', '2025–26', '2026–27', '2027–28', '2028–29'];
  var colleges = [4756, 5116, 4428, 4279, 4443, 4326, 4314, 4259, 5889, 2269, 2204, 2192];
  var universities = [5055, 5273, 3747, 2850, 3120, 3122, 3190, 2931, 4225, 1716, 1660, 1618];

  function padNulls(arr, before, after) {
    var out = [];
    for (var i = 0; i < before; i++) out.push(null);
    for (var j = 0; j < arr.length; j++) out.push(arr[j]);
    for (var k = 0; k < after; k++) out.push(null);
    return out;
  }

  // Historical: indices 0–8 (through 2025–26); projection: indices 8–11
  var colHist = padNulls(colleges.slice(0, 9), 0, 3);
  var colProj = padNulls(colleges.slice(8), 8, 0);
  var uniHist = padNulls(universities.slice(0, 9), 0, 3);
  var uniProj = padNulls(universities.slice(8), 8, 0);

  init('chartAward', {
    animationDuration: 1000,
    animationEasing: 'cubicOut',
    grid: { left: 6, right: 18, top: 30, bottom: 4, containLabel: true },
    tooltip: baseTooltip({
      trigger: 'axis',
      axisPointer: { type: 'line', lineStyle: { color: 'rgba(29,42,68,0.28)', type: 'dashed' } },
      formatter: function (params) {
        var i = params[0].dataIndex;
        return '<span style="opacity:.75">' + awardYears[i] + '</span><br>' +
          '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + C.red + ';margin-right:6px"></span>' +
          'Public colleges&nbsp;&nbsp;<b>$' + colleges[i].toLocaleString('en-US') + '</b><br>' +
          '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#8ea0c4;margin-right:6px"></span>' +
          'Universities&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b>$' + universities[i].toLocaleString('en-US') + '</b>';
      }
    }),
    xAxis: Object.assign({
      type: 'category',
      boundaryGap: false,
      data: awardYears
    }, axisCommon(), {
      axisLabel: {
        color: C.muted, fontSize: 11, fontFamily: FONT, margin: 12, interval: 0,
        formatter: function (v) { return v.slice(0, 4); }
      }
    }),
    yAxis: {
      type: 'value',
      min: 0,
      max: 6500,
      interval: 1000,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: C.muted,
        fontSize: 11,
        fontFamily: FONT,
        formatter: function (v) { return v === 0 ? '$0' : '$' + (v / 1000) + 'k'; }
      },
      splitLine: { lineStyle: { color: C.grid, width: 1 } }
    },
    series: [
      {
        name: 'Public colleges (actual)',
        type: 'line',
        data: colHist,
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: true,
        lineStyle: { color: C.red, width: 2.6 },
        itemStyle: { color: C.red, borderColor: '#fff', borderWidth: 2 },
        emphasis: { scale: 1.4 },
        markArea: {
          silent: true,
          itemStyle: { color: 'rgba(178,58,42,0.045)' },
          data: [[{ xAxis: '2026–27' }, { xAxis: '2028–29' }]]
        },
        markLine: {
          silent: true,
          symbol: 'none',
          lineStyle: { color: C.red, type: 'dashed', width: 1.2, opacity: 0.55 },
          label: {
            show: true,
            position: 'insideEndTop',
            rotate: 0,
            distance: 6,
            formatter: 'Policy change (2026–27)',
            color: C.red,
            fontSize: 10.5,
            fontWeight: 600,
            fontFamily: FONT
          },
          data: [{ xAxis: '2026–27' }]
        }
      },
      {
        name: 'Public colleges (projection)',
        type: 'line',
        data: colProj,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { color: C.red, width: 2.6, type: [6, 5] },
        itemStyle: { color: C.red, borderColor: '#fff', borderWidth: 2 },
        tooltip: { show: false },
        emphasis: { scale: 1.4 }
      },
      {
        name: 'Universities (actual)',
        type: 'line',
        data: uniHist,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { color: C.navy, width: 2.6 },
        itemStyle: { color: C.navy, borderColor: '#fff', borderWidth: 2 },
        emphasis: { scale: 1.4 }
      },
      {
        name: 'Universities (projection)',
        type: 'line',
        data: uniProj,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { color: C.navy, width: 2.6, type: [6, 5] },
        itemStyle: { color: C.navy, borderColor: '#fff', borderWidth: 2 },
        tooltip: { show: false },
        emphasis: { scale: 1.4 }
      }
    ],
    media: [{
      query: { maxWidth: 560 },
      option: {
        grid: { left: 2, right: 8, top: 34, bottom: 4, containLabel: true },
        xAxis: { axisLabel: { fontSize: 9.5, interval: 1 } },
        yAxis: { axisLabel: { fontSize: 10 } }
      }
    }]
  });

  /* ------------------------------------------------------------------------
     3a. Short-term mini: grant share donut (25% grant / 75% loan)
     ------------------------------------------------------------------------ */

  init('miniDonut', {
    animationDuration: 900,
    tooltip: baseTooltip({
      trigger: 'item',
      formatter: function (p) {
        return p.name + ': <b>' + p.value + '%</b>';
      }
    }),
    series: [{
      type: 'pie',
      radius: ['64%', '90%'],
      center: ['50%', '50%'],
      startAngle: 90,
      silent: false,
      label: { show: false },
      labelLine: { show: false },
      itemStyle: { borderColor: '#f0eee7', borderWidth: 2 },
      data: [
        { value: 25, name: 'Grant (maximum)', itemStyle: { color: C.red } },
        { value: 75, name: 'Loan (minimum)', itemStyle: { color: C.navy } }
      ]
    }],
    graphic: [{
      type: 'text',
      left: 'center',
      top: 'middle',
      silent: true,
      style: {
        text: '25%',
        fill: C.ink,
        fontSize: 23,
        fontWeight: 700,
        fontFamily: FONT,
        textAlign: 'center'
      }
    }]
  });

  /* ------------------------------------------------------------------------
     3b. Short-term mini: average university grant 2025–26 vs 2026–27
     ------------------------------------------------------------------------ */

  init('miniGrant', {
    animationDuration: 900,
    grid: { left: 4, right: 4, top: 24, bottom: 2, containLabel: true },
    tooltip: baseTooltip({
      trigger: 'axis',
      axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(29,42,68,0.05)' } },
      formatter: function (params) {
        var p = params[0];
        return p.name + ': <b>$' + p.value.toLocaleString('en-US') + '</b>';
      }
    }),
    xAxis: Object.assign({
      type: 'category',
      data: ['2025–26', '2026–27']
    }, axisCommon(), {
      axisLine: { show: false },
      axisLabel: { color: C.muted, fontSize: 10.5, fontFamily: FONT, margin: 8 }
    }),
    yAxis: { type: 'value', show: false, max: 5200 },
    series: [{
      type: 'bar',
      barWidth: '42%',
      data: [
        { value: 4225, itemStyle: { color: C.navySoft, borderRadius: [4, 4, 0, 0] } },
        { value: 1716, itemStyle: { color: C.red, borderRadius: [4, 4, 0, 0] } }
      ],
      label: {
        show: true,
        position: 'top',
        distance: 4,
        color: C.ink,
        fontSize: 10.5,
        fontWeight: 600,
        fontFamily: FONT,
        formatter: function (p) { return '$' + p.value.toLocaleString('en-US'); }
      }
    }]
  });

  /* ------------------------------------------------------------------------
     3c. Short-term mini: share of students receiving OSG
     ------------------------------------------------------------------------ */

  init('miniShare', {
    animationDuration: 900,
    grid: { left: 4, right: 4, top: 24, bottom: 2, containLabel: true },
    tooltip: baseTooltip({
      trigger: 'axis',
      axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(29,42,68,0.05)' } },
      formatter: function (params) {
        var p = params[0];
        return p.name + ': <b>' + p.value.toFixed(1) + '%</b>';
      }
    }),
    xAxis: Object.assign({
      type: 'category',
      data: ['2025–26', '2026–27']
    }, axisCommon(), {
      axisLine: { show: false },
      axisLabel: { color: C.muted, fontSize: 10.5, fontFamily: FONT, margin: 8 }
    }),
    yAxis: { type: 'value', show: false, max: 70 },
    series: [{
      type: 'bar',
      barWidth: '42%',
      data: [
        { value: 59.0, itemStyle: { color: C.navySoft, borderRadius: [4, 4, 0, 0] } },
        { value: 37.3, itemStyle: { color: C.red, borderRadius: [4, 4, 0, 0] } }
      ],
      label: {
        show: true,
        position: 'top',
        distance: 4,
        color: C.ink,
        fontSize: 10.5,
        fontWeight: 600,
        fontFamily: FONT,
        formatter: function (p) { return p.value.toFixed(1) + '%'; }
      }
    }]
  });

  /* ------------------------------------------------------------------------
     4. Long-Term Trend — share of Ontario-resident students receiving OSG
     Source: FAO Ontario 2026 Spending Plan Review, Figure 4.3
     ------------------------------------------------------------------------ */

  var trendYears = awardYears;
  var shareData = [66.7, 72.6, 46.3, 33.9, 37.4, 39.8, 46.6, 51.4, 59.0, 37.3, 36.4, 35.8];
  var shareHist = padNulls(shareData.slice(0, 9), 0, 3);
  var shareProj = padNulls(shareData.slice(8), 8, 0);

  init('chartTrend', {
    animationDuration: 1100,
    animationEasing: 'cubicOut',
    grid: { left: 6, right: 24, top: 34, bottom: 4, containLabel: true },
    tooltip: baseTooltip({
      trigger: 'axis',
      axisPointer: { type: 'line', lineStyle: { color: 'rgba(29,42,68,0.28)', type: 'dashed' } },
      formatter: function (params) {
        var i = params[0].dataIndex;
        var tag = i >= 9 ? ' <span style="opacity:.7">(projected)</span>' : '';
        return '<span style="opacity:.75">' + trendYears[i] + '</span>' + tag + '<br>' +
          'Students receiving OSG: <b>' + shareData[i].toFixed(1) + '%</b>';
      }
    }),
    xAxis: Object.assign({
      type: 'category',
      boundaryGap: false,
      data: trendYears
    }, axisCommon(), {
      axisLabel: {
        color: C.muted, fontSize: 11, fontFamily: FONT, margin: 12, interval: 0,
        formatter: function (v) { return v.slice(0, 4); }
      }
    }),
    yAxis: {
      type: 'value',
      min: 0,
      max: 80,
      interval: 20,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: C.muted,
        fontSize: 11,
        fontFamily: FONT,
        formatter: '{value}%'
      },
      splitLine: { lineStyle: { color: C.grid, width: 1 } }
    },
    series: [
      {
        name: 'Historical',
        type: 'line',
        data: shareHist.map(function (v, i) {
          return i === 8 ? {
            value: v,
            label: {
              show: true,
              position: 'top',
              distance: 9,
              color: C.navy,
              fontSize: 11,
              fontWeight: 700,
              fontFamily: FONT,
              formatter: '59.0%'
            }
          } : v;
        }),
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { color: C.navy, width: 2.8 },
        itemStyle: { color: C.navy, borderColor: '#fff', borderWidth: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(31,44,73,0.16)' },
            { offset: 1, color: 'rgba(31,44,73,0.01)' }
          ])
        },
        emphasis: { scale: 1.4 },
        markArea: {
          silent: true,
          itemStyle: { color: 'rgba(178,58,42,0.05)' },
          data: [[{ xAxis: '2026–27' }, { xAxis: '2028–29' }]]
        },
        markLine: {
          silent: true,
          symbol: 'none',
          lineStyle: { color: C.red, type: 'dashed', width: 1.2, opacity: 0.55 },
          label: {
            show: true,
            position: 'insideEndTop',
            rotate: 0,
            distance: 6,
            formatter: '2026–27 grant cap begins',
            color: C.red,
            fontSize: 11,
            fontWeight: 600,
            fontFamily: FONT
          },
          data: [{ xAxis: '2026–27' }]
        }
      },
      {
        name: 'Projected',
        type: 'line',
        data: shareProj.map(function (v, i) {
          return i === shareProj.length - 1 ? {
            value: v,
            label: {
              show: true,
              position: 'bottom',
              distance: 9,
              color: C.red,
              fontSize: 11,
              fontWeight: 700,
              fontFamily: FONT,
              formatter: '35.8%'
            }
          } : v;
        }),
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { color: C.red, width: 2.8, type: [7, 5] },
        itemStyle: { color: C.red, borderColor: '#fff', borderWidth: 2 },
        tooltip: { show: false },
        emphasis: { scale: 1.4 }
      }
    ],
    media: [{
      query: { maxWidth: 560 },
      option: {
        grid: { left: 2, right: 12, top: 34, bottom: 4, containLabel: true },
        xAxis: { axisLabel: { fontSize: 9.5, interval: 1 } },
        yAxis: { axisLabel: { fontSize: 10 } }
      }
    }]
  });

  }

  /* ------------------------------------------------------------------------
     Responsive resize
     ------------------------------------------------------------------------ */

  function resizeAll() {
    charts.forEach(function (c) { c.resize(); });
  }

  window.SFCharts = {
    show: function () {
      if (!charts.length) initAll();
      window.requestAnimationFrame(resizeAll);
    },
    resize: resizeAll
  };

  // All sections are visible in the normal page flow, so charts can init now.
  initAll();

  var timer = null;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(resizeAll, 120);
  });

})();
