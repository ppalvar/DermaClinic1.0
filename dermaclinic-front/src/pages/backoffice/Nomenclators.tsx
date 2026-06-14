import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { usePageTitle } from "../../components/layout/BackofficeLayout";
import api from "../../services/api";

interface DiagnosisEntry { id: number; name: string; icdCode: string | null; category: string; isActive: boolean; }
interface MedicationEntry { id: number; genericName: string; commercialName: string | null; form: string; isActive: boolean; }

type Tab = "diagnoses" | "medications";

export default function Nomenclators() {
    const { t } = useTranslation();
    usePageTitle(t("nomenclators.pageTitle"), t("nomenclators.pageSubtitle"));

    const [tab, setTab] = useState<Tab>("diagnoses");
    const [diagnoses, setDiagnoses] = useState<DiagnosisEntry[]>([]);
    const [medications, setMedications] = useState<MedicationEntry[]>([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");

    const loadDiagnoses = async () => {
        setLoading(true);
        try { const r = await api.get<DiagnosisEntry[]>("/clinical/nomenclator/diagnoses"); setDiagnoses(r.data); }
        finally { setLoading(false); }
    };
    const loadMedications = async () => {
        setLoading(true);
        try { const r = await api.get<MedicationEntry[]>("/clinical/nomenclator/medications"); setMedications(r.data); }
        finally { setLoading(false); }
    };

    useEffect(() => { if (tab === "diagnoses") loadDiagnoses(); else loadMedications(); }, [tab]);

    const filteredDx = diagnoses.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || (d.icdCode ?? "").toLowerCase().includes(search.toLowerCase()));
    const filteredMeds = medications.filter(m => m.genericName.toLowerCase().includes(search.toLowerCase()) || (m.commercialName ?? "").toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="bo-card">
            <div className="bo-card__header">
                <h2 className="bo-card__title">{t("nomenclators.cardTitle")}</h2>
            </div>

            <div style={{ display: "flex", gap: "0.5rem", padding: "0.75rem 1rem", borderBottom: "1px solid var(--color-mist)" }}>
                <button
                    className={`btn ${tab === "diagnoses" ? "btn--primary" : "btn--outline"}`}
                    style={{ fontSize: "var(--text-xs)", padding: "0.35rem 0.9rem" }}
                    onClick={() => { setTab("diagnoses"); setSearch(""); }}
                >
                    {t("nomenclators.tabDiagnoses")}
                </button>
                <button
                    className={`btn ${tab === "medications" ? "btn--primary" : "btn--outline"}`}
                    style={{ fontSize: "var(--text-xs)", padding: "0.35rem 0.9rem" }}
                    onClick={() => { setTab("medications"); setSearch(""); }}
                >
                    {t("nomenclators.tabMedications")}
                </button>
                <input
                    type="search"
                    placeholder={t("nomenclators.searchPlaceholder")}
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{ marginLeft: "auto", padding: "0.35rem 0.7rem", border: "1px solid rgba(0,0,0,0.15)", borderRadius: 6, fontSize: "var(--text-sm)", width: 220 }}
                />
            </div>

            {loading ? (
                <div className="bo-loading"><div className="bo-loading__spinner"></div>{t("nomenclators.loading")}</div>
            ) : tab === "diagnoses" ? (
                <div className="bo-table-wrap">
                    <table className="bo-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>{t("nomenclators.colName")}</th>
                                <th>{t("nomenclators.colIcdCode")}</th>
                                <th>{t("nomenclators.colCategory")}</th>
                                <th>{t("nomenclators.colStatus")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDx.length === 0
                                ? <tr><td colSpan={5}><div className="bo-empty">{t("nomenclators.noResults")}</div></td></tr>
                                : filteredDx.map(d => (
                                    <tr key={d.id}>
                                        <td style={{ opacity: 0.4, fontSize: "var(--text-xs)" }}>#{d.id}</td>
                                        <td><strong>{d.name}</strong></td>
                                        <td style={{ fontSize: "var(--text-xs)" }}>{d.icdCode ?? "-"}</td>
                                        <td style={{ fontSize: "var(--text-xs)" }}>{d.category}</td>
                                        <td>
                                            {d.isActive
                                                ? <span className="bo-badge bo-badge--confirmed">{t("nomenclators.active")}</span>
                                                : <span className="bo-badge bo-badge--inactive">{t("nomenclators.inactive")}</span>
                                            }
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="bo-table-wrap">
                    <table className="bo-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>{t("nomenclators.colGenericName")}</th>
                                <th>{t("nomenclators.colCommercialName")}</th>
                                <th>{t("nomenclators.colForm")}</th>
                                <th>{t("nomenclators.colStatus")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMeds.length === 0
                                ? <tr><td colSpan={5}><div className="bo-empty">{t("nomenclators.noResults")}</div></td></tr>
                                : filteredMeds.map(m => (
                                    <tr key={m.id}>
                                        <td style={{ opacity: 0.4, fontSize: "var(--text-xs)" }}>#{m.id}</td>
                                        <td><strong>{m.genericName}</strong></td>
                                        <td style={{ fontSize: "var(--text-xs)" }}>{m.commercialName ?? "-"}</td>
                                        <td style={{ fontSize: "var(--text-xs)" }}>{m.form}</td>
                                        <td>
                                            {m.isActive
                                                ? <span className="bo-badge bo-badge--confirmed">{t("nomenclators.active")}</span>
                                                : <span className="bo-badge bo-badge--inactive">{t("nomenclators.inactive")}</span>
                                            }
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}