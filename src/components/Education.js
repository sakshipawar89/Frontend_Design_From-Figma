import React from 'react';
import './education.css';

function Education() {
    return (
        <>
              <h2 className="services-title" id='education'>Education</h2>
            <div className="container my-5 text-light" id='education'>
                <div className="row">
     
                    <div className="col-md-6 mb-4">
                        <div className="p-3 card1" >
                            <div
                                className="edu text-center mb-2"
                                style={{
                                    border: '2px solid #34ace0',
                                    display: 'inline-block',
                                    padding: '5px 10px',
                                    borderRadius: '5px',
                                }}
                            >
                                2023- 2025
                            </div>
                            <h4 className="mt-2 text-center edu">Master of Computer Application (MCA)</h4>
                            <p className="edutext text-center ">
                                COLLEGE: Sri Balaji University pune ,wakad</p>

                                <p className="edutext text-center">School of Computer studies</p>
                                <p className="edutext text-center">Grade :  8.75 SGPA(current)</p>
                           
                        </div>
                    </div>

                    {/* Second Column */}
                    <div className="col-md-6 mb-4 ">
                        <div className="p-3 card1" >
                            <div
                                className="edu text-center  mb-2"
                                style={{
                                    border: '2px solid #34ace0',
                                    display: 'inline-block',
                                    padding: '5px 10px',
                                    borderRadius: '5px',
                                }}
                            >
                                2019-2023
                            </div>
                            <h4 className="mt-2 edu text-center">B.Sc IT(Information Technology)</h4>
                            <p className=" edutext text-center ">
                                COLLEGE: D.G Ruparel College of Arts Science and Commerce</p>

                            <p className="edutext text-center" >Mumbai University</p>
                            <p className="edutext text-center">Grade : A+ (8.90 CGPA)</p>
                     
                        </div>
                    </div>

                    {/* Third Column */}
                    <div className="col-md-6 mb-4">
                        <div className="p-3 card1" >
                            <div
                                className="edu text-center mb-2"
                                style={{
                                    border: '2px solid #34ace0',
                                    display: 'inline-block',
                                    padding: '5px 10px',
                                    borderRadius: '5px',
                                }}
                            >
                              2017-2019
                            </div>
                            <h4 className="mt-2 text-center edu">Higher Secondary Education</h4>
                            <p className="edutext text-center">V.Z Vaze college of Arts science and commerce</p>
                            <p className="edutext text-center">Maharashtra State Board</p>
                            <p className="edutext text-center">Grade : 72.30</p>
                          
                        </div>
                    </div>
                   

                    {/* Fourth Column */}
                    <div className="col-md-6 mb-4">
                        <div className="p-3 card1">
                            <div
                                className="edu text-center mb-2"
                                style={{
                                    border: '2px solid #34ace0',
                                    display: 'inline-block',
                                    padding: '5px 10px',
                                    borderRadius: '5px',
                                }}
                            >
                                2018 - 2019
                            </div>
                            <h4 className="mt-2 text-center edu">Secondary Education</h4>
                            <p className="edutext text-center">I.E.S Chandrakant patkar vidyalaya</p>
                            <p className="edutext text-center">Maharashtra State Board</p>
                            <p className="edutext text-center">Grade : 89.02%</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Education;
