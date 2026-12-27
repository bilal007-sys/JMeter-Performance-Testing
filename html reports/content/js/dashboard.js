/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 1.6997167138810199, "KoPercent": 98.30028328611898};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.0, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.0, 500, 1500, "Login - Sophie"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - Ash"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - Alliedmarketing"], "isController": false}, {"data": [0.0, 500, 1500, "Login - Bilal"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 11"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 12"], "isController": false}, {"data": [0.0, 500, 1500, "Account - Sophie"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 10"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - Sophie"], "isController": false}, {"data": [0.0, 500, 1500, "Home - Bilal"], "isController": false}, {"data": [0.0, 500, 1500, "Login - Alliedmarketing"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - Bilal"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 1"], "isController": false}, {"data": [0.0, 500, 1500, "Account - Bilal"], "isController": false}, {"data": [0.0, 500, 1500, "Home - Alliedmarketing"], "isController": false}, {"data": [0.0, 500, 1500, "Login - Alliedgamers"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 5"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 4"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 3"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 2"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 5"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 9"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 6"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 8"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 7"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 7"], "isController": false}, {"data": [0.0, 500, 1500, "Home - Alliedgamers"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - User 6"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 8"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 1"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 2"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 3"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 4"], "isController": false}, {"data": [0.0, 500, 1500, "Random category page - Alliedgamers"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 9"], "isController": false}, {"data": [0.0, 500, 1500, "Home - Ash"], "isController": false}, {"data": [0.0, 500, 1500, "Home - Sophie"], "isController": false}, {"data": [0.0, 500, 1500, "Account - Alliedgamers"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 10"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 11"], "isController": false}, {"data": [0.0, 500, 1500, "Home - User 12"], "isController": false}, {"data": [0.0, 500, 1500, "Login - Ash"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 353, 347, 98.30028328611898, 2648.6203966005673, 15, 5969, 2612.0, 4819.200000000001, 5238.3, 5930.159999999999, 57.2958935237786, 385.49586740180166, 0.509600460558351], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Login - Sophie", 1, 0, 0.0, 2575.0, 2575, 2575, 2575.0, 2575.0, 2575.0, 2575.0, 0.38834951456310685, 0.6291717233009708, 0.2377882281553398], "isController": false}, {"data": ["Random category page - Ash", 31, 31, 100.0, 2404.806451612904, 245, 5058, 2419.0, 4308.0, 4657.199999999999, 5058.0, 6.119226213975523, 19.11082307293723, 0.0], "isController": false}, {"data": ["Random category page - Alliedmarketing", 14, 14, 100.0, 2910.6428571428573, 282, 5496, 3033.5, 5276.0, 5496.0, 5496.0, 2.543604651162791, 7.83237191133721, 0.0], "isController": false}, {"data": ["Login - Bilal", 1, 0, 0.0, 2839.0, 2839, 2839, 2839.0, 2839.0, 2839.0, 2839.0, 0.3522367030644593, 0.5754804728777738, 0.20570073089115887], "isController": false}, {"data": ["Random category page - User 11", 21, 21, 100.0, 2644.0000000000005, 115, 5292, 2554.0, 4968.2, 5264.599999999999, 5292.0, 3.947368421052632, 11.932051809210526, 0.0], "isController": false}, {"data": ["Random category page - User 12", 16, 16, 100.0, 2736.5625, 243, 5235, 2735.5, 5001.900000000001, 5235.0, 5235.0, 3.0546009927453226, 9.488950935471554, 0.0], "isController": false}, {"data": ["Account - Sophie", 1, 1, 100.0, 2758.0, 2758, 2758, 2758.0, 2758.0, 2758.0, 2758.0, 0.36258158085569253, 1.1231531000725163, 0.0], "isController": false}, {"data": ["Random category page - User 10", 16, 16, 100.0, 2701.25, 160, 5246, 2699.0, 5009.400000000001, 5246.0, 5246.0, 3.0493615399275775, 9.295118043643987, 0.0], "isController": false}, {"data": ["Random category page - Sophie", 21, 21, 100.0, 2836.4285714285716, 56, 5615, 2836.0, 5255.8, 5583.9, 5615.0, 3.7373198077949814, 11.350475229133298, 0.0], "isController": false}, {"data": ["Home - Bilal", 1, 1, 100.0, 5960.0, 5960, 5960, 5960.0, 5960.0, 5960.0, 5960.0, 0.16778523489932884, 0.40799339345637586, 0.0], "isController": false}, {"data": ["Login - Alliedmarketing", 1, 1, 100.0, 5332.0, 5332, 5332, 5332.0, 5332.0, 5332.0, 5332.0, 0.18754688672168043, 0.5809557858214554, 0.0], "isController": false}, {"data": ["Random category page - Bilal", 17, 17, 100.0, 1796.9411764705883, 79, 3619, 1843.0, 3340.6, 3619.0, 3619.0, 4.694835680751174, 13.781910211267606, 0.0], "isController": false}, {"data": ["Random category page - User 1", 31, 31, 100.0, 1976.1935483870973, 106, 3843, 1978.0, 3563.0, 3764.3999999999996, 3843.0, 8.049857179953259, 24.649137399376784, 0.0], "isController": false}, {"data": ["Account - Bilal", 1, 1, 100.0, 1761.0, 1761, 1761, 1761.0, 1761.0, 1761.0, 1761.0, 0.5678591709256104, 1.7590325099375357, 0.0], "isController": false}, {"data": ["Home - Alliedmarketing", 1, 0, 0.0, 2751.0, 2751, 2751, 2751.0, 2751.0, 2751.0, 2751.0, 0.3635041802980734, 159.21554093965833, 0.1608080016357688], "isController": false}, {"data": ["Login - Alliedgamers", 1, 0, 0.0, 2611.0, 2611, 2611, 2611.0, 2611.0, 2611.0, 2611.0, 0.38299502106472616, 0.6204968163538873, 0.23600572098812714], "isController": false}, {"data": ["Random category page - User 5", 16, 16, 100.0, 2796.625, 311, 5278, 2797.5, 5047.7, 5278.0, 5278.0, 3.0291556228701246, 9.246837727186671, 0.0], "isController": false}, {"data": ["Random category page - User 4", 11, 11, 100.0, 2434.2727272727275, 366, 4504, 2424.0, 4422.200000000001, 4504.0, 4504.0, 2.437403057832927, 7.587672072346555, 0.0], "isController": false}, {"data": ["Random category page - User 3", 15, 15, 100.0, 2650.6000000000004, 26, 5269, 2645.0, 5048.2, 5269.0, 5269.0, 2.843062926459439, 8.506977350265354, 0.0], "isController": false}, {"data": ["Random category page - User 2", 15, 15, 100.0, 2448.266666666667, 253, 4639, 2452.0, 4450.6, 4639.0, 4639.0, 3.229974160206718, 9.886538746231697, 0.0], "isController": false}, {"data": ["Home - User 5", 1, 1, 100.0, 5909.0, 5909, 5909, 5909.0, 5909.0, 5909.0, 5909.0, 0.16923337282112033, 0.41151474445760705, 0.0], "isController": false}, {"data": ["Random category page - User 9", 24, 24, 100.0, 2704.0, 47, 5354, 2706.5, 5015.0, 5297.25, 5354.0, 4.475941812756434, 13.561870570682581, 0.0], "isController": false}, {"data": ["Home - User 6", 1, 1, 100.0, 5105.0, 5105, 5105, 5105.0, 5105.0, 5105.0, 5105.0, 0.1958863858961802, 0.5293140915768854, 0.0], "isController": false}, {"data": ["Random category page - User 8", 13, 13, 100.0, 2793.7692307692314, 392, 5195, 2792.0, 5034.599999999999, 5195.0, 5195.0, 2.5019245573518094, 7.63038124278291, 0.0], "isController": false}, {"data": ["Random category page - User 7", 14, 14, 100.0, 2722.4999999999995, 228, 5217, 2722.0, 5026.5, 5217.0, 5217.0, 2.6804518475971664, 7.926740797913077, 0.0], "isController": false}, {"data": ["Home - User 7", 1, 1, 100.0, 4361.0, 4361, 4361, 4361.0, 4361.0, 4361.0, 4361.0, 0.22930520522815867, 0.7103087021325385, 0.0], "isController": false}, {"data": ["Home - Alliedgamers", 1, 0, 0.0, 2964.0, 2964, 2964, 2964.0, 2964.0, 2964.0, 2964.0, 0.3373819163292847, 147.77360882675438, 0.14925196103238866], "isController": false}, {"data": ["Random category page - User 6", 23, 23, 100.0, 2401.1304347826085, 100, 4702, 2406.0, 4405.8, 4660.599999999999, 4702.0, 4.890495428449926, 15.103599098979373, 0.0], "isController": false}, {"data": ["Home - User 8", 1, 1, 100.0, 4109.0, 4109, 4109, 4109.0, 4109.0, 4109.0, 4109.0, 0.2433682161109759, 0.7538710756875152, 0.0], "isController": false}, {"data": ["Home - User 1", 1, 1, 100.0, 5969.0, 5969, 5969, 5969.0, 5969.0, 5969.0, 5969.0, 0.16753224995811694, 0.40737822499581167, 0.0], "isController": false}, {"data": ["Home - User 2", 1, 1, 100.0, 5955.0, 5955, 5955, 5955.0, 5955.0, 5955.0, 5955.0, 0.16792611251049538, 0.4083359571788413, 0.0], "isController": false}, {"data": ["Home - User 3", 1, 1, 100.0, 4305.0, 4305, 4305, 4305.0, 4305.0, 4305.0, 4305.0, 0.23228803716608595, 0.7195484901277585, 0.0], "isController": false}, {"data": ["Home - User 4", 1, 1, 100.0, 5132.0, 5132, 5132, 5132.0, 5132.0, 5132.0, 5132.0, 0.19485580670303976, 0.6035963074824631, 0.0], "isController": false}, {"data": ["Random category page - Alliedgamers", 30, 30, 100.0, 2534.4000000000005, 15, 5075, 2403.0, 4743.6, 4982.05, 5075.0, 5.905511811023622, 18.198088398129922, 0.0], "isController": false}, {"data": ["Home - User 9", 1, 1, 100.0, 5894.0, 5894, 5894, 5894.0, 5894.0, 5894.0, 5894.0, 0.16966406515100102, 0.427308226586359, 0.0], "isController": false}, {"data": ["Home - Ash", 1, 1, 100.0, 5442.0, 5442, 5442, 5442.0, 5442.0, 5442.0, 5442.0, 0.18375597206909225, 0.5692128353546491, 0.0], "isController": false}, {"data": ["Home - Sophie", 1, 1, 100.0, 5696.0, 5696, 5696, 5696.0, 5696.0, 5696.0, 5696.0, 0.17556179775280897, 0.42690319961376405, 0.0], "isController": false}, {"data": ["Account - Alliedgamers", 1, 1, 100.0, 2295.0, 2295, 2295, 2295.0, 2295.0, 2295.0, 2295.0, 0.43572984749455335, 1.3497412854030502, 0.0], "isController": false}, {"data": ["Home - User 10", 1, 1, 100.0, 4676.0, 4676, 4676, 4676.0, 4676.0, 4676.0, 4676.0, 0.21385799828913601, 0.6624585650128315, 0.0], "isController": false}, {"data": ["Home - User 11", 1, 0, 0.0, 3221.0, 3221, 3221, 3221.0, 3221.0, 3221.0, 3221.0, 0.3104625892579944, 135.98291728112386, 0.13734331341198386], "isController": false}, {"data": ["Home - User 12", 1, 1, 100.0, 4205.0, 4205, 4205, 4205.0, 4205.0, 4205.0, 4205.0, 0.23781212841854935, 0.736660225921522, 0.0], "isController": false}, {"data": ["Login - Ash", 1, 1, 100.0, 5342.0, 5342, 5342, 5342.0, 5342.0, 5342.0, 5342.0, 0.1871958068139274, 0.5798682609509548, 0.0], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 347, 100.0, 98.30028328611898], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 353, 347, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 347, "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": ["Random category page - Ash", 31, 31, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 31, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - Alliedmarketing", 14, 14, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 14, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Random category page - User 11", 21, 21, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 21, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - User 12", 16, 16, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 16, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Account - Sophie", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - User 10", 16, 16, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 16, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - Sophie", 21, 21, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 21, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - Bilal", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Login - Alliedmarketing", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - Bilal", 17, 17, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 17, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - User 1", 31, 31, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 31, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Account - Bilal", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Random category page - User 5", 16, 16, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 16, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - User 4", 11, 11, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 11, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - User 3", 15, 15, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 15, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - User 2", 15, 15, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 15, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - User 5", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - User 9", 24, 24, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 24, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - User 6", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - User 8", 13, 13, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 13, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - User 7", 14, 14, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 14, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - User 7", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Random category page - User 6", 23, 23, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 23, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - User 8", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - User 1", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - User 2", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - User 3", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - User 4", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Random category page - Alliedgamers", 30, 30, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 30, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - User 9", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - Ash", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - Sophie", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Account - Alliedgamers", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Home - User 10", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Home - User 12", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Login - Ash", 1, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
