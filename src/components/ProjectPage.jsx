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
                <section id="Authors" className="section" style={{marginBottom: "2rem"}}>
                    <div style={{ 
                        display: "flex", 
                        backgroundColor: "#f9f9f9", 
                        padding: "1em", 
                        borderRadius: "1em",
                        /*boxShadow: "0 8px 100px rgba(0,0,0,0.1)"*/
                    }}>
                        <div style={{ width: "25dvw" }}>
                            <GitHubRepoDescriptionViewer owner={owner} repo={repo} />
                        </div><div>
                            <GitHubRepoAuthorsViewer owner={owner} repo={repo}/>
                        </div>
                    </div>
                </section><section id="Documentation" style={{paddingTop: "5rem"}} className="section">
                    <GitHubRepoReadMeViewer owner={owner} repo={repo} />
                </section>
            </div>
        </div>
    );
}