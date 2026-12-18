import { useCallback, useEffect, useMemo, useState } from "react";
import SearchInput from "../components/SearchInput.jsx";
import Select from "../components/Select.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
import LampGrid from "../components/LampGrid.jsx";
import Loader from "../components/Loader.jsx";
import { getLamps } from "../api/LampsApi.js";
import "../styles/catalog.css";

const typeOptions = [
  { value: "all", label: "All types" },
  { value: "Table lamp", label: "Table lamp" },
  { value: "Ceiling lamp", label: "Ceiling lamp" },
  { value: "Wall lamp", label: "Wall lamp" },
  { value: "Outdoor lamp", label: "Outdoor lamp" },
];

const powerOptions = [
  { value: "all", label: "Any power" },
  { value: "low", label: "Up to 30 W" },
  { value: "high", label: "Over 30 W" },
];

const sortOptions = [
  { value: "default", label: "Default" },
  { value: "power", label: "Power" },
  { value: "diodes", label: "LED bulbs" },
];

function CatalogPage() {
  const [lamps, setLamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [power, setPower] = useState("all");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    let active = true;

    async function fetchCatalog() {
      setLoading(true);
      setError("");

      try {
        const params = {};
        if (type !== "all") params.type = type;
        if (power !== "all") params.power = power;
        if (sort !== "default") params.sort = sort;

        const data = await getLamps(params);
        if (active) {
          setLamps(data);
        }
      } catch (err) {
        if (active) {
          setError("Failed to load lamps from server.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchCatalog();
    return () => {
      active = false;
    };
  }, [type, power, sort]);

  // 1. МЕМОІЗАЦІЯ ЗНАЧЕННЯ (useMemo):
  // Кешуємо відфільтрований список ламп; перераховується тільки коли змінилися lamps або search
  const shownLamps = useMemo(() => {
    return lamps.filter((lamp) =>
      lamp.manufacturer.toLowerCase().includes(search.toLowerCase())
    );
  }, [lamps, search]);

  // 2. МЕМОІЗАЦІЯ ФУНКЦІЇ (useCallback):
  // Зберігаємо одне й те саме посилання на функцію скидання фільтрів між рендерами
  const handleClear = useCallback(() => {
    setSearch("");
    setType("all");
    setPower("all");
    setSort("default");
  }, []);

  return (
    <section className="catalog">
      <h1 className="section-title">Catalog</h1>

      <div className="catalog__filters">
        <SearchInput
          placeholder="Search by manufacturer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select
          label="Type"
          options={typeOptions}
          value={type}
          onChange={(e) => setType(e.target.value)}
        />
        <Select
          label="Power"
          options={powerOptions}
          value={power}
          onChange={(e) => setPower(e.target.value)}
        />
        <Select
          label="Sort by"
          options={sortOptions}
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        />
        <PrimaryButton variant="outline" onClick={handleClear}>
          Clear
        </PrimaryButton>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="catalog__empty">{error}</p>
      ) : shownLamps.length > 0 ? (
        <LampGrid lamps={shownLamps} />
      ) : (
        <p className="catalog__empty">No lamps found.</p>
      )}
    </section>
  );
}

export default CatalogPage;