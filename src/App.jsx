import Container from "./components/Container";
import Button from "./components/Button";
import Star from "./assets/Star.svg";
import { useState } from "react";
import Card from "./assets/Online.svg"

function App() {
  const [showCard, setShowCard] = useState(false);
  const [page, setPage] = useState(0);

  return (
    <div className="main-container">
      {!showCard && (
        <>
          <Container
            className="mid-box"
            width={412}
            height={416}
            bordered="30px"
          >
            <Container width={341} height={48}>
              <Container
                className="box-one"
                width={48}
                height={48}
                bordered="50%"
                bgColor="#262E38"
              >
                <img src={Star} alt="star" />
              </Container>
            </Container>

            <Container className="box-two" width={341} height={43}>
              How did we do?
            </Container>
            <Container className="box-three" width={341} height={72}>
              Please let us know how we did with your support request. All
              feedback is appreciated to help us improve our offering!
            </Container>
            <Container className="box-four" width={341} height={51}>
              <Button
                onClick={() => {
                  setPage(1);
                }}
                className="btn"
                width={51}
                height={51}
                bordered="50%"
              >
                1
              </Button>
              <Button
                onClick={() => {
                  setPage(2);
                }}
                className="btn"
                width={51}
                height={51}
                bordered="50%"
              >
                2
              </Button>
              <Button
                onClick={() => {
                  setPage(3);
                }}
                className="btn"
                width={51}
                height={51}
                bordered="50%"
              >
                3
              </Button>
              <Button
                onClick={() => {
                  setPage(4);
                }}
                className="btn"
                width={51}
                height={51}
                bordered="50%"
              >
                4
              </Button>
              <Button
                onClick={() => {
                  setPage(5);
                }}
                className="btn"
                width={51}
                height={51}
                bordered="50%"
              >
                5
              </Button>
            </Container>
            <Button
              onClick={() => {
                if(page >= 1){
                  setShowCard(true)
                }
              }}
              className="box-five"
              width={341}
              height={45}
              bordered="22.5px"
            >
              Submit
            </Button>
          </Container>
        </>
      )}

      {showCard && (
        <>
        <Container className="blanked-page" width={412} height={416} bordered="30px">
          <Container className="cont-one" width={340} height={108}>
            <img src={Card} alt="Card" />
          </Container>
          <Container bordered="22.5px" width={193} height={32} className="cont-two" >You selected {page} of 5</Container>
          <Container width={340} height={43} className="cont-three" >Thank you!</Container>
          <Container width={340} height={72} className="cont-four" >
            We appreciate you taking the time to give a 
            rating. If you ever need more support, don't 
            hesitate to get in touch!
            </Container>
        </Container>
        </>
      )}
    </div>
  );
}

export default App;
