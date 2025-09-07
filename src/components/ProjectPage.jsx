import Navbar from './Navbar';
import GitHubRepoReadMeViewer from './GitHubRepoReadMeViewer';
import GitHubRepoDescriptionViewer from './GitHubRepoDescriptionViewer';
import GitHubRepoAuthorsViewer from './GitHubRepoAuthorsViewer';
import { useState } from 'react'

export default function ProjectPage({ owner, repo }) {
    return (
        <div style={{width: "100%"}}>
            
            <section id="Authors" className="section">
                <GitHubRepoAuthorsViewer owner={owner} repo={repo}/>
            </section><section id="About" className="section">
                <GitHubRepoDescriptionViewer owner={owner} repo={repo} />
            </section><section id="Documentation" className="section">
                <GitHubRepoReadMeViewer owner={owner} repo={repo} />
            </section>
        </div>
    );
}