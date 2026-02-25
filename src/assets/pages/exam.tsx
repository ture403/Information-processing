import { useState, useEffect } from 'react';
import examData from '../exam.json';

// JSON 데이터의 각 문제에 대한 타입 정의
interface Question {
  no: number;
  category: string;
  question: string;
  answer: string;
}

const Exam = () => {
  // 화면에 보여줄 섞인 질문 리스트 상태 (타입을 명시적으로 지정함)
  const [questions, setQuestions] = useState<Question[]>(examData.questions);
  // 각 문제별 정답 표시 여부를 상태로 관리함
  const [showAnswer, setShowAnswer] = useState<{ [key: number]: boolean }>({});

  // 렌더링될 때(매번 들어올 때)마다 질문을 랜덤하게 섞어줌
  useEffect(() => {
    const shuffled = [...examData.questions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
  }, []);

  // 클릭 시 정답 표시 토글 함수
  const toggleAnswer = (no: number) => {
    setShowAnswer((prev) => ({
      ...prev,
      [no]: !prev[no],
    }));
  };

  return (
    <div style={{ 
      padding: '20px 5%', 
      maxWidth: '800px', 
      margin: '0 auto', 
      fontFamily: 'sans-serif',
      boxSizing: 'border-box'
    }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ 
          fontSize: 'clamp(1.5rem, 5vw, 2rem)', 
          color: '#333', 
          marginBottom: '10px',
          wordBreak: 'keep-all'
        }}>
          {examData.exam}
        </h1>
        <p style={{ color: '#666', fontSize: 'clamp(0.9rem, 3vw, 1.1rem)' }}>
          {examData.year_based}
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {questions.map((q) => (
          <div 
            key={q.no} 
            onClick={() => toggleAnswer(q.no)}
            style={{ 
              border: '1px solid #eaeaea', 
              borderRadius: '12px', 
              padding: '20px', 
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
              backgroundColor: showAnswer[q.no] ? '#f8f9fe' : '#ffffff',
              cursor: 'pointer',
              transition: 'all 0.2s ease-in-out'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ 
                backgroundColor: '#e6f2ff', 
                color: '#0066cc', 
                padding: '4px 10px', 
                borderRadius: '20px', 
                fontSize: '0.85rem', 
                fontWeight: 'bold' 
              }}>
                {q.category}
              </span>
            </div>
            
            <h3 style={{ 
              margin: '0 0 15px 0', 
              fontSize: 'clamp(1.05rem, 4vw, 1.2rem)', 
              color: '#222', 
              lineHeight: '1.5',
              wordBreak: 'keep-all'
            }}>
              Q. {q.question}
            </h3>
            
            {showAnswer[q.no] ? (
              <div 
                style={{ 
                  marginTop: '15px', 
                  padding: '15px', 
                  backgroundColor: '#e8f5e9', 
                  borderRadius: '8px',
                  borderLeft: '5px solid #4caf50',
                  color: '#2e7d32',
                  fontSize: 'clamp(0.95rem, 3.5vw, 1.1rem)',
                  fontWeight: 'bold',
                  wordBreak: 'keep-all',
                  animation: 'fadeIn 0.3s'
                }}
              >
                A. {q.answer}
              </div>
            ) : (
               <div 
                style={{ 
                  marginTop: '15px', 
                  padding: '12px', 
                  backgroundColor: '#f5f5f5', 
                  borderRadius: '8px',
                  color: '#a0a0a0',
                  textAlign: 'center',
                  fontSize: '0.95rem'
                }}
              >
                💡 클릭하여 정답 확인하기
              </div>
            )}
          </div>
        ))}
      </div>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-5px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
};

export default Exam;