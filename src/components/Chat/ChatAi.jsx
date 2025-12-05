"use client";

import React, { useState, useEffect } from "react";
import { FaUserDoctor } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import Image from "next/image";

const ChatAi = () => {
  const router = useRouter();

  const [progress, setProgress] = useState(0);
  const [showTyping, setShowTyping] = useState(false);
  const [dotIndex, setDotIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [healthy, setHealthy] = useState(false);

  const dots = [0, 1, 2];

  const questions = [
    {
      q: "How are you feeling today?",
      btns: [
        { label: "Not great ☹️", detail: "Patient is not feeling well" },
        { label: "I feel okay 😊", detail: "Patient feels okay" },
      ],
    },
    {
      q: "Are you experiencing stress, anxiety or mental pressure?",
      btns: [
        { label: "Yes", detail: "Patient has stress/anxiety" },
        { label: "No", detail: "No stress or anxiety" },
      ],
    },
    {
      q: "Do you have a fever or chills?",
      btns: [
        { label: "Fever for 3 days", detail: "Fever lasted 3 days" },
        { label: "No", detail: "No fever" },
      ],
    },
    {
      q: "Do you have a cough?",
      btns: [
        { label: "Dry cough at night", detail: "Dry cough mainly at night" },
        { label: "No cough at all", detail: "No cough reported" },
      ],
    },
    {
      q: "Are you short of breath?",
      btns: [
        { label: "Yes", detail: "Patient feels shortness of breath" },
        { label: "No", detail: "Normal breathing" },
      ],
    },
    {
      q: "Have you had headaches recently?",
      btns: [
        { label: "Mild headache", detail: "Mild headache present" },
        { label: "No", detail: "No headache" },
      ],
    },
    {
      q: "Any muscle or body pain?",
      btns: [
        { label: "Back pain", detail: "Patient has back pain" },
        { label: "No pain", detail: "No body pain" },
      ],
    },
    {
      q: "Do you have a sore throat?",
      btns: [
        { label: "Yes it hurts", detail: "Sore throat present" },
        { label: "No throat issues", detail: "No sore throat" },
      ],
    },
    {
      q: "Do you feel nauseous or are vomiting?",
      btns: [
        { label: "Yes", detail: "Nausea or vomiting present" },
        { label: "No", detail: "No nausea or vomiting" },
      ],
    },
    {
      q: "Do you have diarrhea?",
      btns: [
        { label: "3 times since morning", detail: "Diarrhea 3 times today" },
        { label: "No", detail: "No diarrhea" },
      ],
    },
    {
      q: "Is your heartbeat irregular or fast?",
      btns: [
        { label: "Spikes sometimes", detail: "Heartbeat spikes occasionally" },
        { label: "Feels normal", detail: "Heartbeat is normal" },
      ],
    },
    {
      q: "Any known allergies?",
      btns: [
        { label: "Yes", detail: "Patient has allergies" },
        { label: "No", detail: "No known allergies" },
      ],
    },
    {
      q: "Would you like to proceed with your health report?",
      btns: [
        { label: "Yes", detail: "Patient agreed to generate health report" },
        { label: "No", detail: "Patient declined to generate health report" },
      ],
    },
  ];

  useEffect(() => {
    if (!showTyping) return;
    const interval = setInterval(() => {
      setDotIndex((prev) => (prev + 1) % 3);
    }, 400);
    return () => clearInterval(interval);
  }, [showTyping]);

  useEffect(() => {
    if (finished && healthy) {
      router.push("/chatconform");
    }
  }, [finished, healthy, router]);

  const askNext = (nextStep) => {
    setShowTyping(true);
    setTimeout(() => {
      setShowTyping(false);
      setStep(nextStep);
      setProgress(((nextStep + 1) / questions.length) * 100);
    }, 1200);
  };

  const handleAnswer = (answer) => {
    if (step === 0 && answer.label === "I feel okay 😊") {
      setHealthy(true);
      setFinished(true);
      return;
    }

    const newAnswers = [...answers];
    newAnswers[step] = answer;
    setAnswers(newAnswers);

    if (step === questions.length - 1) {
      if (answer.label === "No") {
        router.push("/");
      } else {
        setFinished(true);
      }
      return;
    }

    askNext(step + 1);
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
      setAnswers((prev) => prev.slice(0, step - 1));
      setProgress(((step - 1 + 1) / questions.length) * 100);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto p-4 space-y-6 bg-[#F8F9FB] ">
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1F4091] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-1 relative">
        <div className="w-12 h-12 rounded-full bg-[#1F4091] flex items-center justify-center">
          <FaUserDoctor className="text-white w-6 h-6" />
        </div>

        {showTyping && (
          <div className="flex items-center justify-start w-12 mt-1 ml-0.5 space-x-1">
            {dots.map((_, index) => (
              <span
                key={index}
                className="w-3 h-3 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: dotIndex === index ? "#374151" : "#9CA3AF",
                }}
              ></span>
            ))}
          </div>
        )}
      </div>

      {!finished && !showTyping && step < questions.length && (
        <div className="flex flex-col gap-3 mt-2">
          <div className="p-3 max-w-[85%] self-start">
            <p className="text-gray-800 font-medium">{questions[step].q}</p>
          </div>

          <div className="flex flex-col items-end gap-2 my-5">
            {questions[step].btns.map((btn, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(btn)}
                className="flex items-center justify-center gap-2 px-4 py-2 border border-[#1F4091] text-[#1F4091] rounded-[25px] bg-white transition-all duration-300 w-[220px] hover:bg-[#1F4091] hover:text-white text-sm sm:text-base"
              >
                {btn.label}
              </button>
            ))}
          </div>

          {step > 0 && (
            <div className="flex justify-start my-27">
              <button
                onClick={handleBack}
                className="text-sm text-[#123daa] hover:text-[#1F4091] flex items-center gap-1"
              >
                <Image
                  src="/images/icons/prev.png"
                  alt="Previous"
                  width={16}
                  height={16}
                />
                Previous
              </button>
            </div>
          )}
        </div>
      )}

      {finished && healthy && (
        <div className="text-center text-gray-700 text-sm">
          Redirecting to your health report...
        </div>
      )}

      {finished && !healthy && (
        <div className="mt-4 p-4 bg-white rounded-xl space-y-3 mb-10">
          <h2 className="text-lg font-bold text-[#1F4091]">
            Your Health Check Report
          </h2>
          <p className="text-gray-700">Let’s take a look at what we found.</p>

          <div>
            <h3 className="font-semibold text-gray-800 mb-1">
              Symptoms Noticed:
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {answers.map(
                (a, i) =>
                  a && (
                    <li key={i} className="break-words">
                      {a.detail}
                    </li>
                  )
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-1">AI Analysis:</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li className="text-blue-700">Mild Viral Infection</li>
              <li className="text-[#F2C94C]">
                No immediate danger, but rest and hydration are recommended.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-1">
              When to seek help?
            </h3>
            <p className="text-gray-700 text-sm">
              If symptoms persist, worsen, or new ones appear, please contact a
              healthcare provider.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatAi;
