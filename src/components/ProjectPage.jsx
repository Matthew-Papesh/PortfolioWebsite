import Navbar from './Navbar';
import GitHubRepoReadMeViewer from './GitHubRepoReadMeViewer';
import GitHubRepoDescriptionViewer from './GitHubRepoDescriptionViewer';
import GitHubRepoAuthorsViewer from './GitHubRepoAuthorsViewer';
import { useState } from 'react'

export default function ProjectPage({ owner, repo }) {
    return (
        <div>
            <Navbar />
            <div style={{ display: "inline-block" }}>
                <section id="Authors" className="section">
                    <div style={{ display: "flex" }}>
                        <div style={{ width: "25dvw" }}>
                            <GitHubRepoDescriptionViewer owner={owner} repo={repo} />
                        </div><div>
                            <GitHubRepoAuthorsViewer owner={owner} repo={repo}/>
                        </div>
                    </div>
                </section><section id="Documentation" className="section">
                    <GitHubRepoReadMeViewer owner={owner} repo={repo} />
                </section>
            </div>
        </div>
    );
}