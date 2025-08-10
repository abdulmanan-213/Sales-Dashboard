import ApexChart from "react-apexcharts";

export default function AnalyticsChart() {
  const chartOptions = {
    chart: {
      height: 350,
      type: "line",
      zoom: {
        enabled: false,
      },
      toolbar: {
        show: false,
      },
    },
    colors: ["#3B82F6", "#10B981"],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 3,
    },
    grid: {
      show: false,
    },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
      ],
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: {
          colors: "dark",
          fontSize: "14px",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#6B7280",
          fontSize: "12px",
        },
        formatter: function (value) {
          return value.toFixed(0);
        },
      },
    },
    tooltip: {
      y: {
        formatter: function (val) {
          return val.toFixed(0);
        },
      },
    },
  };

  const chartSeries = [
    {
      name: "Clicks",
      data: [30, 40, 35, 50, 49, 60, 90, 121, 140],
    },
    {
      name: "CPC",
      data: [20, 29, 50, 36, 44, 80, 100, 98, 120],
    },
  ];

  return (
    <div className="max-w-6xl w-full bg-white rounded-lg p-7 md:p-6">
      <h1 className="text-gray-900 text-2xl font-bold mb-5">Sales Chart</h1>
      <div className="flex justify-between mb-5">
        <div className="grid gap-4 grid-cols-2">
          <div>
            <h5 className="inline-flex items-center text-gray-500 dark:text-gray-900 leading-none font-bold mb-2">
              Clicks
            </h5>
            <p className="text-gray-900 dark:text-gray-900 text-2xl leading-none font-bold">
              42,3k
            </p>
          </div>
          <div>
            <h5 className="inline-flex items-center text-gray-500 dark:text-gray-900 leading-none font-bold mb-2">
              CPC
            </h5>
            <p className="text-gray-900 dark:text-gray-900 text-2xl leading-none font-bold">
              $5.40
            </p>
          </div>
        </div>
      </div>

      <ApexChart
        options={chartOptions}
        series={chartSeries}
        type="line"
        height={350}
        width="100%"
      />

      <div className="grid grid-cols-1 items-center border-gray-200 border-t dark:border-gray-700 justify-between mt-2.5">
        <div className="pt-5"></div>
      </div>
    </div>
  );
}
