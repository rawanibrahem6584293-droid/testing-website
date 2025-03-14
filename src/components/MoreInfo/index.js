import React from "react";
import './style.css';
import info1 from '../../images/images (2).png';
import info2 from '../../images/images (3).png';
import info3 from '../../images/download.png';
import info4 from '../../images/images (4).png';
const MoreInfo = () =>
{
    return (
        <div className="info-section">
            <div className="info-header">
                <h2 className="info-header-title">How To Summarize Information For Presentation</h2>
            </div>
            <div className="info-body">
                <div className="info-one">
                    <div className="info-one-one">
                        <h1 className="info-one-one-num">1</h1>
                    </div>
                    <div className="info-one-two">
                        <div className="info-one-two-title">
                            <p className="info-p-1">Identify One Core Message</p>
                            <p className="info-p-2">
                                You can not  expect to tackle many complex ideas within
                                a single presentation.
                                instead ,identify a single central message that You
                                would like to communicate
                                to your audience . Then build your presentation around
                                that core message.
                            </p>

                        </div>
                        <div className="info-one-two-img">
                            <img src={info1} className="info-img1" />

                        </div>
                    </div>
                </div>
                <div className="info-two">
                    <div className="info-two-one">
                        <div className="info-two-one-img">
                            <img src={info2} className="info-img2" />

                        </div>
                        <div className="info-two-one-title">
                            <p className="info-p-11">Eliminate Any Extra Info</p>
                            <p className="info-p-2">
                                Use that core message to identify
                                everything that doessn't belong
                                in the presentation.
                                Aim to eliminate everything that isn't immeditly
                                relevant to the topic at hand,
                                remotely redundant or unessential to
                                understanding the core message.
                            </p>

                        </div>
                    </div>
                    <div className="info-two-two">
                        <h1 className="info-two-two-num">2</h1>
                    </div>
                </div>
                <div className="info-three">
                    <div className="info-three-one">
                        <h1 className="info-one-one-num">3</h1>
                    </div>
                    <div className="info-one-two">
                        <div className="info-one-two-title">
                            <p className="info-p-111">Incude One Takaway Per Slide</p>
                            <p className="info-p-2">
                                To make sure You don't overwhelm your audience with too much information,
                                spread out your content to cover one major takeaway per slide.
                                Try to limit each slide to a single statement or idea.
                            </p>

                        </div>
                        <div className="info-one-two-img">
                            <img src={info3} className="info-img1" />

                        </div>
                    </div>
                </div>
                <div className="info-four">
                    <div className="info-two-one">
                        <div className="info-two-one-img">
                            <img src={info4} className="info-img2" />

                        </div>
                        <div className="info-two-one-title">
                            <p className="info-p-1111">Use Visual To Highlight The Key Ideas</p>
                            <p className="info-p-2">
                                As important as having one major takeaway per slide is having visuals that highlight the major
                                takeaway on each slide. Unique visuals will help make your message memorable. They are a great
                                way to eliminate extra text, too.
                            </p>

                        </div>
                    </div>
                    <div className="info-four-two">
                        <h1 className="info-two-two-num">4</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default MoreInfo;