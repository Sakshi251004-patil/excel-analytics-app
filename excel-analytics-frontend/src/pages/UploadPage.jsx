// pages/UploadPage.jsx
import { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import { Bar, Line, Pie } from 'react-chartjs-2';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import 'chart.js/auto';

function UploadPage() {
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [xAxis, setXAxis] = useState('');
  const [yAxis, setYAxis] = useState('');
  const [fileName, setFileName] = useState('');
  const [uploadTime, setUploadTime] = useState('');
  const [uploaderName, setUploaderName] = useState('');
  const [chartType, setChartType] = useState(localStorage.getItem('chartType') || 'bar');
  const [activeTab, setActiveTab] = useState('upload');
  const chartRef = useRef();
  const history = JSON.parse(localStorage.getItem('uploadHistory')) || [];

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const parsed = JSON.parse(user);
      setUploaderName(parsed.name || '');
    }
  }, []);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('token');

      const res = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const parsed = res.data.data;
      setData(parsed);

      const keys = Object.keys(parsed[0]);
      setColumns(keys);
      setXAxis(keys[0]);
      setYAxis(keys[1]);

      const timestamp = new Date().toLocaleString();
      setUploadTime(timestamp);

      const updatedHistory = [
        { name: file.name, time: timestamp, user: uploaderName },
        ...history.filter(f => f.name !== file.name)
      ].slice(0, 5);
      localStorage.setItem('uploadHistory', JSON.stringify(updatedHistory));
    } catch (err) {
      console.error('❌ Upload failed', err);
      alert('❌ Upload failed');
    }
  };

  const chartData = {
    labels: data.map((item) => item[xAxis]),
    datasets: [
      {
        label: yAxis,
        data: data.map((item) => item[yAxis]),
        backgroundColor: ['#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#f87171'],
        borderColor: '#3b82f6',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: document.documentElement.classList.contains('dark') ? '#fff' : '#000'
        }
      },
      title: {
        display: true,
        text: `${xAxis} vs ${yAxis}`,
        color: document.documentElement.classList.contains('dark') ? '#fff' : '#000'
      },
    },
    scales: chartType === 'pie' ? {} : {
      x: { ticks: { color: document.documentElement.classList.contains('dark') ? '#ddd' : '#333' } },
      y: { ticks: { color: document.documentElement.classList.contains('dark') ? '#ddd' : '#333' } }
    }
  };

  const downloadImage = async () => {
    const canvas = await html2canvas(chartRef.current);
    const link = document.createElement('a');
    link.download = 'chart.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const downloadPDF = async () => {
    const canvas = await html2canvas(chartRef.current);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF();
    pdf.addImage(imgData, 'PNG', 10, 10, 180, 100);
    pdf.save('chart.pdf');
  };

  const renderChart = () => {
    if (chartType === 'bar') return <Bar data={chartData} options={chartOptions} />;
    if (chartType === 'line') return <Line data={chartData} options={chartOptions} />;
    if (chartType === 'pie') return <Pie data={chartData} options={chartOptions} />;
  };

  const handleChartTypeChange = (type) => {
    setChartType(type);
    localStorage.setItem('chartType', type);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-white p-6 rounded-xl shadow-lg transition duration-300">
      {/* Tabs */}
      <div className="mb-6 flex gap-4">
        <button onClick={() => setActiveTab('upload')} className={`px-4 py-2 rounded ${activeTab === 'upload' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
          📤 Upload
        </button>
        <button onClick={() => setActiveTab('history')} className={`px-4 py-2 rounded ${activeTab === 'history' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
          📁 History
        </button>
      </div>

      {/* Upload Tab */}
      {activeTab === 'upload' && (
        <div className="space-y-4">
          <input
            type="file"
            accept=".xls,.xlsx"
            onChange={handleFile}
            className="block w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded"
          />

          {columns.length > 0 && (
            <div className="flex flex-wrap gap-4 mt-4">
              <select value={xAxis} onChange={(e) => setXAxis(e.target.value)} className="p-2 border rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                {columns.map((col) => <option key={col} value={col}>{col}</option>)}
              </select>
              <select value={yAxis} onChange={(e) => setYAxis(e.target.value)} className="p-2 border rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                {columns.map((col) => <option key={col} value={col}>{col}</option>)}
              </select>
              <select value={chartType} onChange={(e) => handleChartTypeChange(e.target.value)} className="p-2 border rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                <option value="bar">📊 Bar</option>
                <option value="line">📈 Line</option>
                <option value="pie">🟣 Pie</option>
              </select>
            </div>
          )}

          {data.length > 0 && (
            <div className="mt-6 space-y-4">
              <div ref={chartRef} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
                {renderChart()}
              </div>
              <div className="flex gap-4">
                <button onClick={downloadImage} className="px-4 py-2 bg-emerald-500 text-white rounded shadow">Download PNG</button>
                <button onClick={downloadPDF} className="px-4 py-2 bg-indigo-500 text-white rounded shadow">Download PDF</button>
              </div>
              {fileName && uploadTime && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Uploaded by <strong>{uploaderName || 'N/A'}</strong> — <strong>{fileName}</strong> at {uploadTime}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">🕒 Recent Uploads</h3>
          <ul className="list-disc ml-6">
            {history.length === 0 ? (
              <li>No recent uploads</li>
            ) : (
              history.map((entry, index) => (
                <li key={index}><strong>{entry.name}</strong> — {entry.time} {entry.user && `by ${entry.user}`}</li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default UploadPage;
