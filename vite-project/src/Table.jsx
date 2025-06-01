import React from "react";
import "./Table.css";

const RiskMatrix = () => {
  return (
    <div className="matrix-wrapper">
      <h3 className="matrix-title">Risk Matrix for time period from 01.01.2021 to 30.12.2021</h3>

      <div className="matrix-axis-container">
        <div className="y-axis-label">Likelihood Score →</div>

        <div className="matrix-with-x-axis">
          <table className="risk-matrix">
            <tbody>
              <tr>
                <td className="yellow"></td>
                <td className="orange"></td>
                <td className="orange">d/id-(G)</td>
                <td className="red"></td>
                <td className="red">p/pc-(A,E)</td>
              </tr>
              <tr>
                <td className="lightgreen">b-(E)</td>
                <td className="yellow">paper-(A,E)</td>
                <td className="orange">i/ic/iw-(A,C)</td>
                <td className="orange"></td>
                <td className="red">
                  ca-(A,I); <br />
                  mb/ms-(B,C,D,E,F,G,H)
                </td>
              </tr>
              <tr>
                <td className="lightgreen">mpl-(B, D,H)</td>
                <td className="yellow">
                  qc/ma-(A,I); <br />
                  jd-(B, C, D,E, F, G,H)
                </td>
                <td className="yellow">
                  other dealy-(B,C, <br />
                  D,E,H)
                </td>
                <td className="orange"></td>
                <td className="orange"></td>
              </tr>
              <tr>
                <td className="lightgreen">
                  s-(C,D,E); v-(F); <br />
                  bc-(E); d-(D)
                </td>
                <td className="lightgreen"></td>
                <td className="yellow"></td>
                <td className="yellow"></td>
                <td className="orange"></td>
              </tr>
              <tr>
                <td className="green">cb-(F)</td>
                <td className="lightgreen"></td>
                <td className="lightgreen"></td>
                <td className="lightgreen"></td>
                <td className="yellow"></td>
              </tr>
            </tbody>
          </table>

          <div className="x-axis-label">Severity Score →</div>
        </div>
      </div>
    </div>
  );
};

export default RiskMatrix;
