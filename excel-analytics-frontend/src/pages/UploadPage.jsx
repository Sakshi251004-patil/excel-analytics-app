import { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import { Bar, Line, Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUploadCloud, FiFileText, FiClock, FiUser, FiDownload, FiImage } from 'react-icons/fi';
import './UploadPage.css';

function UploadPage() {
  // Component State
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [xAxis, setXAxis] = useState('');
  const [yAxis, setYAxis] = useState('');
  const [fileName, setFileName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [chartType, setChartType] = useState(localStorage.getItem('chartType') || 'bar');
  const [activeTab, setActiveTab] = useState('upload');
  const [history, setHistory] = useState(JSON.parse(localStorage.getItem('uploadHistory')) || []);
  const [uploaderName, setUploaderName] = useState('');
  
  // Refs
  const chartRef = useRef();
  const fileInputRef = useRef();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setUploaderName(JSON.parse(user).name || '');
    }
  }, []);

  // --- Core Functions ---

  const handleFile = async (file) => {
    if (!file) return;
    
    // Reset previous analysis state
    setData([]);
    setIsUploading(true);
    setFileName(file.name);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const parsedData = res.data.data;
      if (!parsedData || parsedData.length === 0) {
        throw new Error("No data found in the file.");
      }

      const keys = Object.keys(parsedData[0]);
      setData(parsedData);
      setColumns(keys);
      setXAxis(keys[0]);
      setYAxis(keys[1] || keys[0]);

      // Update local history
      const newEntry = { name: file.name, time: new Date().toLocaleString(), user: uploaderName };
      const updatedHistory = [newEntry, ...history.filter(f => f.name !== file.name)].slice(0, 5);
      setHistory(updatedHistory);
      localStorage.setItem('uploadHistory', JSON.stringify(updatedHistory));

    } catch (err) {
      console.error('❌ Upload or data processing failed', err);
      alert('❌ Upload failed. Please check the console for details.');
      setData([]);
    } finally {
      setIsUploading(false);
    }
  };

  // --- Drag and Drop Handlers ---
  const handleDragEvents = (e, isOver) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(isOver);
  };
  
  const handleDrop = (e) => {
    handleDragEvents(e, false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFile(droppedFile);
  };
  
  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) handleFile(selectedFile);
    e.target.value = null; // Reset input to allow re-uploading the same file
  };

  // --- Chart Configuration and Download ---
  const getFilteredData = () => {
    if (!yAxis || data.length === 0) return [];
    if (chartType === 'pie') return data;
    return data.filter(item => item && typeof item[yAxis] !== 'undefined' && !isNaN(parseFloat(item[yAxis])));
  };
  const filteredData = getFilteredData();

  const chartData = {
    labels: filteredData.map(item => item[xAxis]),
    datasets: [{
      label: yAxis,
      data: filteredData.map(item => parseFloat(item[yAxis])),
      backgroundColor: ['#8a74f9', '#60a5fa', '#34d399', '#fbbf24', '#f87171', '#a78bfa'],
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
    }],
  };
  
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: '#e0e0e0' } },
      title: { display: true, text: `${yAxis} by ${xAxis}`, color: '#ffffff', font: { size: 16 } },
    },
    scales: chartType === 'pie' ? {} : {
      x: { ticks: { color: '#d1d5db' }, grid: { color: 'rgba(255, 255, 255, 0.1)' } },
      y: { ticks: { color: '#d1d5db' }, grid: { color: 'rgba(255, 255, 255, 0.1)' } },
    },
  };

  const downloadChart = async (format) => {
    if (!chartRef.current) return;
    const canvas = await html2canvas(chartRef.current, { backgroundColor: '#111827' });
    if (format === 'png') {
      const link = document.createElement('a');
      link.download = `${fileName}-chart.png`;
      link.href = canvas.toDataURL();
      link.click();
    } else {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'landscape' });
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${fileName}-chart.pdf`);
    }
  };

  const renderChart = () => {
    if (!filteredData || filteredData.length === 0) {
      return <div className="flex items-center justify-center h-full text-gray-400">Please select a column with numeric data for the Y-axis.</div>;
    }
    if (chartType === 'bar') return <Bar data={chartData} options={chartOptions} />;
    if (chartType === 'line') return <Line data={chartData} options={chartOptions} />;
    return <Pie data={chartData} options={chartOptions} />;
  };

  return (
    <div className="text-white w-full">
      {/* Tabs */}
      <div className="mb-6 flex border-b border-white/10">
        <button onClick={() => setActiveTab('upload')} className={`px-4 py-2 font-medium transition ${activeTab === 'upload' ? 'text-white border-b-2 border-purple-400' : 'text-gray-400'}`}>Upload</button>
        <button onClick={() => setActiveTab('history')} className={`px-4 py-2 font-medium transition ${activeTab === 'history' ? 'text-white border-b-2 border-purple-400' : 'text-gray-400'}`}>History</button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'upload' ? (
          <motion.div key="upload" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {data.length === 0 ? (
              <div
                className={`file-drop-zone ${isDragOver ? 'drag-over' : ''}`}
                onClick={() => fileInputRef.current.click()}
                onDragOver={(e) => handleDragEvents(e, true)}
                onDragLeave={(e) => handleDragEvents(e, false)}
                onDrop={handleDrop}
              >
                <input type="file" accept=".xls,.xlsx" ref={fileInputRef} onChange={handleFileSelect} />
                <FiUploadCloud className="icon" />
                <p className="font-semibold">Click to browse or drag & drop</p>
                <p className="text-sm text-gray-400">Supports .xls and .xlsx</p>
                {isUploading && <p className="mt-4 text-purple-400">Uploading {fileName}...</p>}
              </div>
            ) : (
              <div className="space-y-6">
                {/* Chart Configuration */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-white/5 rounded-lg">
                  <select value={xAxis} onChange={(e) => setXAxis(e.target.value)} className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none transition">
                    {columns.map(col => <option key={col} value={col} className="text-black">{col}</option>)}
                  </select>
                  <select value={yAxis} onChange={(e) => setYAxis(e.target.value)} className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none transition">
                    {columns.map(col => <option key={col} value={col} className="text-black">{col}</option>)}
                  </select>
                  <select value={chartType} onChange={(e) => { setChartType(e.target.value); localStorage.setItem('chartType', e.target.value); }} className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none transition">
                    <option value="bar" className="text-black">📊 Bar Chart</option>
                    <option value="line" className="text-black">📈 Line Chart</option>
                    <option value="pie" className="text-black">🟣 Pie Chart</option>
                  </select>
                </div>
                
                {/* Chart Display */}
                <div ref={chartRef} className="h-96 bg-white/5 p-4 rounded-xl shadow-lg">{renderChart()}</div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 items-center">
                  <button onClick={() => downloadChart('png')} className="flex items-center gap-2 px-5 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-emerald-500 to-green-600 hover:brightness-110 transition"><FiImage /> Download PNG</button>
                  <button onClick={() => downloadChart('pdf')} className="flex items-center gap-2 px-5 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:brightness-110 transition"><FiDownload /> Download PDF</button>
                  <button onClick={() => setData([])} className="px-5 py-2 rounded-lg font-semibold text-gray-300 bg-white/10 hover:bg-white/20 transition">
                    Upload New File
                  </button>
                </div>

              </div>
            )}
          </motion.div>
        ) : (
          <motion.div key="history" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <h3 className="text-xl font-semibold mb-4 text-purple-300">🕒 Recent Uploads</h3>
            <ul className="space-y-3">
              {history.length === 0 ? <li className="text-gray-400">No recent activity.</li> : history.map((entry, index) => (<li key={index} className="flex items-start gap-4 p-3 bg-white/5 rounded-lg"><FiFileText className="text-purple-400 mt-1 flex-shrink-0" /><div className="flex-grow"><p className="font-semibold text-white">{entry.name}</p><div className="flex items-center gap-4 text-sm text-gray-400 mt-1"><span className="flex items-center gap-1"><FiClock size={14} />{entry.time}</span>{entry.user && <span className="flex items-center gap-1"><FiUser size={14} />{entry.user}</span>}</div></div></li>))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default UploadPage;