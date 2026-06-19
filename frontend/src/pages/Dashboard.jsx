import React, { useEffect, useState, useCallback } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import RecordsTable from "../components/RecordsTable";
import AnalyticsChart from "../components/AnalyticsChart";
import Loader from "../components/Loader";
import DeleteModal from "../components/DeleteModal";
import RecordForm from "../components/RecordForm";

import {
  getAllRecords,
  getDashboardAnalytics
} from "../services/recordService";

import "../styles/dashboard.css";

const Dashboard = () => {

  const [records, setRecords] = useState([]);

  const [analytics, setAnalytics] = useState({
    total: 0,
    active: 0,
    completed: 0,
    pending: 0,
    categories: {}
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");

  const [loading, setLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);

  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // =========================
  // RECORDS
  // =========================
  const loadRecords = useCallback(async () => {
    try {
      setLoading(true);

      const res = await getAllRecords({
        search,
        status,
        category
      });

      setRecords(res?.data?.data || []);

    } catch (err) {
      console.log(err);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  }, [search, status, category]);

  // =========================
  // ANALYTICS (FINAL FIX)
  // =========================
  const loadAnalytics = useCallback(async () => {
    try {
      const res = await getDashboardAnalytics();

      // ✅ FIX: supports BOTH response formats
      const data =
        res?.data?.data ||
        res?.data ||
        {};

      setAnalytics({
        total: Number(data.total || 0),
        active: Number(data.active || 0),
        completed: Number(data.completed || 0),
        pending: Number(data.pending || 0),
        categories: data.categories || {}
      });

    } catch (err) {
      console.log(err);

      setAnalytics({
        total: 0,
        active: 0,
        completed: 0,
        pending: 0,
        categories: {}
      });
    }
  }, []);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  // =========================
  // DELETE
  // =========================
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setDeleteModal(true);
  };

  const confirmDelete = () => {
    console.log("Delete ID:", deleteId);
    setDeleteId(null);
    setDeleteModal(false);
  };

  // =========================
  // CREATE
  // =========================
  const handleCreate = (data) => {
    console.log("Create:", data);
    setShowForm(false);
  };

  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="dashboard-main">

        <Navbar />

        <DashboardCard analytics={analytics} />

        <div className="dashboard-controls">

          <SearchBar search={search} setSearch={setSearch} />

          <FilterBar
            status={status}
            setStatus={setStatus}
            category={category}
            setCategory={setCategory}
          />

          <button className="add-btn" onClick={() => setShowForm(true)}>
            + Add Record
          </button>

        </div>

        {loading && <Loader />}

        {showForm && <RecordForm onSubmit={handleCreate} />}

        <RecordsTable records={records} onDelete={handleDeleteClick} />

        <AnalyticsChart analytics={analytics} />

        <DeleteModal
          isOpen={deleteModal}
          onClose={() => setDeleteModal(false)}
          onConfirm={confirmDelete}
        />

      </div>
    </div>
  );
};

export default Dashboard;