import React, { useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AlertTriangle,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  CloudSun,
  ExternalLink,
  FileCheck2,
  Languages,
  Leaf,
  MapPin,
  Mic,
  MicOff,
  ScanSearch,
  Search,
  ShieldCheck,
  Sprout,
  Upload,
  Volume2
} from "lucide-react";
import { cropCalendar, diseaseRules, districts, schemes, sourceLedger, translations } from "./data";
import "./styles.css";

const monthNow = new Date().getMonth() + 1;
const symptomOptions = [...new Set(diseaseRules.flatMap((item) => item.symptoms))].sort();
const cropOptions = [...new Set([...diseaseRules.map((item) => item.crop), ...cropCalendar.map((item) => item.crop)])].sort();

function getSeason(month) {
  if ([6, 7, 8, 9].includes(month)) return "Kharif / monsoon";
  if ([10, 11, 12, 1, 2].includes(month)) return "Rabi / cool season";
  return "Pre-monsoon / zaid";
}

function scoreDisease(rule, crop, selectedSymptoms, notes) {
  const cropScore = !crop || rule.crop === crop ? 2 : -2;
  const selectedScore = selectedSymptoms.filter((symptom) => rule.symptoms.includes(symptom)).length * 3;
  const noteText = notes.toLowerCase();
  const noteScore = rule.symptoms.filter((symptom) => noteText.includes(symptom)).length;
  return cropScore + selectedScore + noteScore;
}

function chooseSpeechLang(language) {
  if (language === "bn") return "bn-IN";
  if (language === "mni" || language === "mniMayek") return "mni-IN";
  return "en-IN";
}

function App() {
  const [language, setLanguage] = useState("en");
  const [active, setActive] = useState("dashboard");
  const [districtName, setDistrictName] = useState("Imphal East");
  const [crop, setCrop] = useState("Tomato");
  const [selectedSymptoms, setSelectedSymptoms] = useState(["water-soaked spots"]);
  const [notes, setNotes] = useState("");
  const [photo, setPhoto] = useState(null);
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState({ status: "idle" });
  const [voiceState, setVoiceState] = useState("idle");
  const recognitionRef = useRef(null);
  const t = translations[language];
  const district = districts.find((item) => item.name === districtName) ?? districts[0];

  const matches = useMemo(() => {
    return diseaseRules
      .map((rule) => ({ ...rule, score: scoreDisease(rule, crop, selectedSymptoms, notes) }))
      .filter((rule) => rule.score > 1)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }, [crop, selectedSymptoms, notes]);

  const suitableCrops = useMemo(() => {
    return cropCalendar
      .filter((item) => item.zones.includes(district.zone) && item.months.includes(monthNow))
      .sort((a, b) => a.crop.localeCompare(b.crop));
  }, [district.zone]);

  const filteredSchemes = schemes.filter((scheme) => {
    const haystack = `${scheme.name} ${scheme.department} ${scheme.benefits}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  async function fetchWeather() {
    setWeather({ status: "loading" });
    try {
      const params = new URLSearchParams({
        latitude: district.lat,
        longitude: district.lon,
        current: "temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m",
        daily: "precipitation_sum,temperature_2m_max,temperature_2m_min",
        timezone: "auto"
      });
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
      if (!response.ok) throw new Error("weather unavailable");
      const data = await response.json();
      setWeather({ status: "ready", data });
    } catch (error) {
      setWeather({ status: "error", message: "Live weather could not be loaded. Seasonal advisory is still available from local database." });
    }
  }

  function toggleSymptom(symptom) {
    setSelectedSymptoms((current) =>
      current.includes(symptom) ? current.filter((item) => item !== symptom) : [...current, symptom]
    );
  }

  function handlePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPhoto({ name: file.name, url: URL.createObjectURL(file) });
  }

  function runVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceState("unsupported");
      return;
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
      setVoiceState("idle");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = chooseSpeechLang(language);
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.onstart = () => setVoiceState("listening");
    recognition.onerror = () => setVoiceState("error");
    recognition.onend = () => {
      recognitionRef.current = null;
      setVoiceState("idle");
    };
    recognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript.toLowerCase();
      handleVoiceCommand(spoken);
    };
    recognitionRef.current = recognition;
    recognition.start();
  }

  function handleVoiceCommand(spoken) {
    const commandMap = [
      { keys: ["disease", "diagnose", "লাইনা", "ꯂꯥꯏꯅ", "রোগ"], action: () => setActive("diagnose") },
      { keys: ["climate", "weather", "advisory", "নোংচুপ", "ꯅꯣꯡꯆꯨꯞ", "আবহাওয়া"], action: () => setActive("advisory") },
      { keys: ["scheme", "benefit", "স্কীম", "ꯁ꯭ꯀꯤꯝ", "প্রকল্প"], action: () => setActive("schemes") },
      { keys: ["sources", "source", "উৎস", "মফম", "ꯃꯐꯝ"], action: () => setActive("sources") },
      { keys: ["tomato", "টমেটো"], action: () => setCrop("Tomato") },
      { keys: ["chilli", "মরোক", "মরিচ"], action: () => setCrop("Chilli") },
      { keys: ["cabbage", "কবি", "বাঁধাকপি"], action: () => setCrop("Cabbage") }
    ];
    const match = commandMap.find((item) => item.keys.some((key) => spoken.includes(key)));
    if (match) match.action();
    setNotes((current) => `${current}${current ? "\n" : ""}Voice: ${spoken}`);
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Leaf size={24} /></div>
          <div>
            <strong>{t.app}</strong>
            <span>by Nemesis Technology and Innovation</span>
          </div>
        </div>

        <label className="field compact">
          <span><Languages size={16} /> {t.language}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="en">English</option>
            <option value="mni">Meiteilon / Manipuri</option>
            <option value="mniMayek">ꯃꯩꯇꯩ ꯃꯌꯦꯛ</option>
            <option value="bn">বাংলা</option>
          </select>
        </label>

        <nav>
          {[
            ["dashboard", t.dashboard, Sprout],
            ["diagnose", t.diagnose, ScanSearch],
            ["advisory", t.advisory, CloudSun],
            ["schemes", t.schemes, FileCheck2],
            ["sources", t.sources, BookOpenCheck]
          ].map(([id, label, Icon]) => (
            <button className={active === id ? "active" : ""} key={id} onClick={() => setActive(id)}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>

        <button className="voice" onClick={runVoice}>
          {voiceState === "listening" ? <MicOff size={18} /> : <Mic size={18} />}
          {voiceState === "listening" ? t.listening : t.speak}
        </button>
        {voiceState === "unsupported" && <p className="tiny warn">Voice recognition is not supported in this browser.</p>}
        {voiceState === "error" && <p className="tiny warn">Voice recognition stopped. Try again in Chrome/Edge.</p>}
      </aside>

      <main>
        <header className="topbar">
          <div>
            <p className="eyebrow">Verified farmer advisory workspace</p>
            <h1>{t.app}</h1>
          </div>
          <label className="field location">
            <span><MapPin size={16} /> {t.location}</span>
            <select value={districtName} onChange={(event) => setDistrictName(event.target.value)}>
              {districts.map((item) => <option key={item.name}>{item.name}</option>)}
            </select>
          </label>
        </header>

        {active === "dashboard" && (
          <section className="grid dashboard">
            <div className="hero-panel">
              <div>
                <p className="eyebrow">No fake data policy</p>
                <h2>Detect risk, advise clearly, verify locally.</h2>
                <p>{t.noFake}</p>
              </div>
              <ShieldCheck size={72} />
            </div>
            <div className="metric">
              <Sprout size={22} />
              <span>Season</span>
              <strong>{getSeason(monthNow)}</strong>
            </div>
            <div className="metric">
              <MapPin size={22} />
              <span>Agro zone</span>
              <strong>{district.zone}</strong>
            </div>
            <div className="metric">
              <FileCheck2 size={22} />
              <span>Verified schemes</span>
              <strong>{schemes.length}</strong>
            </div>
            <div className="wide panel">
              <h3><CheckCircle2 size={20} /> {t.suitableNow}</h3>
              <CropList crops={suitableCrops} language={language} />
            </div>
          </section>
        )}

        {active === "diagnose" && (
          <section className="two-col">
            <div className="panel">
              <h2><ScanSearch size={22} /> {t.diagnose}</h2>
              <p className="notice"><AlertTriangle size={16} /> {t.modelNotice}</p>
              <label className="field">
                <span>{t.crop}</span>
                <select value={crop} onChange={(event) => setCrop(event.target.value)}>
                  {cropOptions.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="upload">
                <Upload size={18} />
                <span>{photo ? photo.name : "Upload leaf / plant photo"}</span>
                <input type="file" accept="image/*" onChange={handlePhoto} />
              </label>
              {photo && <img className="preview" src={photo.url} alt="Uploaded plant preview" />}
              <div className="symptoms">
                <span className="label">{t.symptoms}</span>
                {symptomOptions.map((symptom) => (
                  <button
                    type="button"
                    className={selectedSymptoms.includes(symptom) ? "chip selected" : "chip"}
                    key={symptom}
                    onClick={() => toggleSymptom(symptom)}
                  >
                    {symptom}
                  </button>
                ))}
              </div>
              <label className="field">
                <span>{t.notes}</span>
                <textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Example: brown spots on lower leaves after rain" />
              </label>
            </div>
            <div className="panel">
              <h2><Search size={22} /> Advisory result</h2>
              {matches.length ? matches.map((match) => (
                <article className="result" key={`${match.crop}-${match.disease}`}>
                  <div>
                    <strong>{match.crop}: {match.disease}</strong>
                    <span>{match.type} · urgency {match.urgency}</span>
                  </div>
                  <p>{match.action}</p>
                  <small>Matched symptoms: {match.symptoms.filter((symptom) => selectedSymptoms.includes(symptom)).join(", ") || "notes/crop match"}</small>
                </article>
              )) : (
                <p className="empty">No reliable match from the local verified rules. Add symptoms or contact a KVK / horticulture office for diagnosis.</p>
              )}
            </div>
          </section>
        )}

        {active === "advisory" && (
          <section className="two-col">
            <div className="panel">
              <h2><CloudSun size={22} /> {t.advisory}</h2>
              <div className="advisory-card">
                <CalendarDays size={22} />
                <div>
                  <span>Current season</span>
                  <strong>{getSeason(monthNow)} in {district.zone} zone</strong>
                </div>
              </div>
              <button className="primary" onClick={fetchWeather}><CloudSun size={18} /> Load live weather</button>
              {weather.status === "loading" && <p className="tiny">Loading Open-Meteo weather...</p>}
              {weather.status === "error" && <p className="notice"><AlertTriangle size={16} /> {weather.message}</p>}
              {weather.status === "ready" && (
                <div className="weather-grid">
                  <div><span>Temp</span><strong>{weather.data.current.temperature_2m}°C</strong></div>
                  <div><span>Humidity</span><strong>{weather.data.current.relative_humidity_2m}%</strong></div>
                  <div><span>Rain now</span><strong>{weather.data.current.precipitation} mm</strong></div>
                  <div><span>Wind</span><strong>{weather.data.current.wind_speed_10m} km/h</strong></div>
                </div>
              )}
              <p className="notice"><ShieldCheck size={16} /> Advisory combines the selected district, season, and live weather only when the public API responds.</p>
            </div>
            <div className="panel">
              <h2><Sprout size={22} /> {t.suitableNow}</h2>
              <CropList crops={suitableCrops} language={language} detailed />
            </div>
          </section>
        )}

        {active === "schemes" && (
          <section className="panel">
            <div className="section-head">
              <h2><FileCheck2 size={22} /> {t.schemes}</h2>
              <label className="search">
                <Search size={16} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search MIDH, PMKSY, seed, insurance" />
              </label>
            </div>
            <div className="scheme-list">
              {filteredSchemes.map((scheme) => (
                <article className="scheme" key={scheme.name}>
                  <h3>{scheme.name}</h3>
                  <p className="dept">{scheme.department}</p>
                  <dl>
                    <dt>{t.benefits}</dt><dd>{scheme.benefits}</dd>
                    <dt>{t.how}</dt><dd>{scheme.howToApply}</dd>
                    <dt>{t.where}</dt><dd>{scheme.where}</dd>
                  </dl>
                  <small>Source: {scheme.source}</small>
                </article>
              ))}
            </div>
          </section>
        )}

        {active === "sources" && (
          <section className="panel">
            <h2><BookOpenCheck size={22} /> Data ledger</h2>
            <p className="notice"><ShieldCheck size={16} /> Every local fact in Loumee.V1.3 is tied to a visible source or marked as farmer-entered observation.</p>
            <div className="source-list">
              {sourceLedger.map((source) => (
                <a className="source" href={source.url} target="_blank" rel="noreferrer" key={source.url}>
                  <div>
                    <strong>{source.title}</strong>
                    <span>{source.usedFor}</span>
                    <small>Checked {source.checked}</small>
                  </div>
                  <ExternalLink size={18} />
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function CropList({ crops, language, detailed = false }) {
  if (!crops.length) return <p className="empty">No crop in the local calendar for this exact month and district zone. Ask the district office for local variety advice.</p>;
  return (
    <div className="crop-list">
      {crops.map((item) => {
        const label = language === "bn" ? item.cropBn : language === "mni" || language === "mniMayek" ? item.cropMni : item.crop;
        return (
          <article className="crop-card" key={item.crop}>
            <strong>{label}</strong>
            <span>{item.crop} · {item.season}</span>
            {detailed && <p>{item.notes}</p>}
          </article>
        );
      })}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
