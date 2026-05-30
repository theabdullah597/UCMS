    import React, { useContext, useMemo, useState } from "react";
    import { AppContext } from "../context/AppContext.jsx";
    import CourseCard from "../components/CourseCard.jsx";

    export default function Courses() {
    const ctx = useContext(AppContext);
    const { courses = [], addCourse, deleteCourse } = ctx || {};

    const [title, setTitle] = useState("");
    const [code, setCode] = useState("");
    const [error, setError] = useState("");

    const [query, setQuery] = useState("");

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return courses;
        return courses.filter((c) => {
        const t = String(c.title ?? "").toLowerCase();
        const cd = String(c.code ?? "").toLowerCase();
        return t.includes(q) || cd.includes(q) || String(c.id).includes(q);
        });
    }, [query, courses]);

    function onSubmit(e) {
        e.preventDefault();
        setError("");

        const res = addCourse?.({ title, code });
        if (!res?.ok) {
        setError(res?.error || "Failed to add course.");
        return;
        }

        setTitle("");
        setCode("");
    }

    return (
        <div className="panel">
        <div className="panelHeader">
            <div>
            <div className="panelTitle">Courses</div>
            <div className="muted">Add, view, delete courses.</div>
            </div>
        </div>

        <form className="formGrid" onSubmit={onSubmit}>
            <div>
            <label className="label">Course Title</label>
            <input
                className="input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Data Structures"
            />
            </div>

            <div>
            <label className="label">Course Code (optional)</label>
            <input
                className="input"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g., CS201"
            />
            </div>

            {error ? (
            <div className="notice" role="alert">
                <div className="noticeStrong">Error</div>
                <div className="muted" style={{ marginTop: 6 }}>
                {error}
                </div>
            </div>
            ) : null}

            <div className="btnRow">
            <button className="btn btnPrimary" type="submit">
                Add Course
            </button>
            </div>
        </form>

        <hr />

        <div className="panelHeader" style={{ marginBottom: 10 }}>
            <div className="panelTitle">Search</div>
        </div>

        <input
            className="input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, code, or id..."
        />

        <div className="footerHint" style={{ marginTop: 10 }}>
            Showing <b>{filtered.length}</b> of <b>{courses.length}</b>
        </div>

        <div style={{ height: 14 }} />

        {filtered.length ? (
            <div className="cardGrid">
            {filtered.map((c) => (
                <CourseCard key={c.id} course={c} onDelete={deleteCourse} />
            ))}
            </div>
        ) : (
            <div className="notice">
            <div className="noticeStrong">No courses found.</div>
            <div className="muted" style={{ marginTop: 6 }}>
                Add a course or adjust the search.
            </div>
            </div>
        )}
        </div>
    );
    }
