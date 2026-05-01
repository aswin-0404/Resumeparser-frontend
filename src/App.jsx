import { useState } from 'react';
import './App.css'
import JobList from './components/JobList'
import UploadResume from './components/UploadResume'
import MatchResult from './components/MatchResult';
import CandidateList from './components/CandidateList';

function App() {
  const [candidateId, setCandidateId] = useState(null);
  const [matchResult, setMatchResult] = useState(null);

  return (
    <>
      <div className='text-center font-bold text-2xl'>
      <h1>Resume Parser App</h1>
    </div>
    <UploadResume setCandidateId={setCandidateId}/>

    <JobList candidateId={candidateId}
        setMatchResult={setMatchResult}/>

    <MatchResult result={matchResult} />
    <CandidateList/>
    </>
    
  )
}

export default App
