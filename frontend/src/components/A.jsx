/* eslint-disable no-unused-vars */
import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ResultContext } from '../Context/Result';

function A() {
  const ResultState = useContext(ResultContext);
  const [MathMarks, setMathMarks] = useState('');
  const [EnglishMarks, setEnglishMarks] = useState('');
  const [PhysicsMarks, setPhysicsMarks] = useState('');
  const [ChemistryMarks, setChemistryMarks] = useState('');
  const [Noofstudents, setNoofstudent] = useState('');

  const handleSubmit = async () => {
    const totalMarks = parseInt(MathMarks) + parseInt(PhysicsMarks) + parseInt(ChemistryMarks) + parseInt(EnglishMarks);
    const percentage = totalMarks / 4.0;
    await ResultState.setNoofstudents(Noofstudents);
    await ResultState.setMarks([MathMarks, PhysicsMarks, ChemistryMarks, EnglishMarks]);
    await ResultState.setPercentage(percentage);
    await ResultState.setPercentile(parseInt(Noofstudents) / 2.0);
  };

  return (
    <div className='Adiv'>
      <form>
        <label htmlFor="noofstudent">
          <span># students : </span>
          <input min="1" max="200" type="number" placeholder='50' id="noofstudent" value={Noofstudents} onChange={(e) => setNoofstudent(e.target.value)} /><br />
        </label><br />
        <h4 style={{ color: "rgb(24, 47, 53)" }}>Your Score</h4>
        <label htmlFor="Math">
          <span>Math : </span>
          <input min="1" max="100" type="number" placeholder='/100' id="Math" value={MathMarks} onChange={(e) => setMathMarks(e.target.value)} /><br />
        </label>
        <label htmlFor="Physics">
          <span>Physics : </span>
          <input min="1" max="100" type="number" placeholder='/100' id="Physics" value={PhysicsMarks} onChange={(e) => setPhysicsMarks(e.target.value)} /><br />
        </label>
        <label htmlFor="Chemistry">
          <span>Chemistry : </span>
          <input min="1" max="100" type="number" placeholder='/100' id="Chemistry" value={ChemistryMarks} onChange={(e) => setChemistryMarks(e.target.value)} /><br />
        </label>
        <label htmlFor="English">
          <span>English : </span>
          <input min="1" max="100" type="number" placeholder='/100' id="English" value={EnglishMarks} onChange={(e) => setEnglishMarks(e.target.value)} /><br />
        </label>
      </form>
      <Link to="/Result"><button onClick={handleSubmit}>Submit</button></Link>
    </div>
  )
}

export default A;
