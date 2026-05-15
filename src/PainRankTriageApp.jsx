import { useMemo, useState } from "react";

export default function PainRankTriageApp() {
  const symptomsWeights = {
    fever: 3,
    nausea: 2,
    vomiting: 3,
    dizziness: 2,
    confusion: 8,
    neck: 6,
    bleeding: 7,
    breathing: 10,
  };

  const bodyAreas = [
    "Head",
    "Chest",
    "Abdomen",
    "Back",
    "Left Arm",
    "Right Arm",
    "Left Leg",
    "Right Leg",
  ];

  const defaultPain = {
    name: "",
    intensity: 5,
    duration: 6,
    impact: 5,
    bodyArea: "Head",
    symptoms: [],
  };

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    sex: "",
    language: "English",
  });

  const [pains, setPains] = useState([
    { ...defaultPain, name: "Migraine" },
  ]);

  const updatePain = (index, field, value) => {
    const updated = [...pains];
    updated[index][field] = value;
    setPains(updated);
  };

  const toggleSymptom = (index, symptom) => {
    const updated = [...pains];

    if (updated[index].symptoms.includes(symptom)) {
      updated[index].symptoms = updated[index].symptoms.filter(
        (s) => s !== symptom
      );
    } else {
      updated[index].symptoms.push(symptom);
    }

    setPains(updated);
  };

  const addPain = () => {
    setPains([...pains, { ...defaultPain }]);
  };

  const calculateScore = (pain) => {
    const symptomScore = pain.symptoms.reduce(
      (acc, symptom) => acc + symptomsWeights[symptom],
      0
    );

    const rawScore =
      pain.intensity * 2 +
      pain.duration * 1.5 +
      symptomScore +
      pain.impact * 2;

    const adjustedScore = rawScore * (pain.duration / 24);

    return adjustedScore.toFixed(1);
  };

  const getUrgency = (score) => {
    const value = parseFloat(score);

    if (value >= 18) {
      return {
        label: "RED - Immediate Attention",
        style: "bg-red-500 text-white",
      };
    }

    if (value >= 13) {
      return {
        label: "ORANGE - High Priority",
        style: "bg-orange-500 text-white",
      };
    }

    if (value >= 6) {
      return {
        label: "YELLOW - Moderate Priority",
        style: "bg-yellow-400 text-black",
      };
    }

    return {
      label: "GREEN - Low Priority",
      style: "bg-green-500 text-white",
    };
  };

  const highestCase = useMemo(() => {
    if (pains.length === 0) return null;

    return pains.reduce((prev, current) => {
      return calculateScore(current) > calculateScore(prev)
        ? current
        : prev;
    });
  }, [pains]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-5xl font-black tracking-tight mb-2">
            PainRank Triage
          </h1>
          <p className="text-zinc-400 text-lg">
            Smart hospital intake & urgency scoring system.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 shadow-2xl">
              <h2 className="text-2xl font-bold mb-5">Patient Information</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  className="bg-zinc-800 border border-zinc-700 rounded-2xl p-4 outline-none"
                  placeholder="Full Name"
                  value={patient.name}
                  onChange={(e) =>
                    setPatient({ ...patient, name: e.target.value })
                  }
                />

                <input
                  className="bg-zinc-800 border border-zinc-700 rounded-2xl p-4 outline-none"
                  placeholder="Age"
                  type="number"
                  value={patient.age}
                  onChange={(e) =>
                    setPatient({ ...patient, age: e.target.value })
                  }
                />

                <select
                  className="bg-zinc-800 border border-zinc-700 rounded-2xl p-4"
                  value={patient.sex}
                  onChange={(e) =>
                    setPatient({ ...patient, sex: e.target.value })
                  }
                >
                  <option value="">Sex</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>

                <select
                  className="bg-zinc-800 border border-zinc-700 rounded-2xl p-4"
                  value={patient.language}
                  onChange={(e) =>
                    setPatient({ ...patient, language: e.target.value })
                  }
                >
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>
            </div>

            {pains.map((pain, index) => {
              const score = calculateScore(pain);
              const urgency = getUrgency(score);

              return (
                <div
                  key={index}
                  className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 shadow-xl"
                >
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-2xl font-bold">
                      Symptom #{index + 1}
                    </h2>

                    <div
                      className={`px-4 py-2 rounded-full text-sm font-bold ${urgency.style}`}
                    >
                      {urgency.label}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-zinc-300 mb-2">
                        Symptom Name
                      </label>
                      <input
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl p-4 outline-none"
                        placeholder="Chest Pain, Migraine, Flu..."
                        value={pain.name}
                        onChange={(e) =>
                          updatePain(index, "name", e.target.value)
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 mb-2">
                        Body Area
                      </label>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {bodyAreas.map((area) => (
                          <button
                            key={area}
                            type="button"
                            onClick={() =>
                              updatePain(index, "bodyArea", area)
                            }
                            className={`p-3 rounded-2xl border transition-all ${
                              pain.bodyArea === area
                                ? "bg-white text-black border-white"
                                : "bg-zinc-800 border-zinc-700"
                            }`}
                          >
                            {area}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <label>Intensity</label>
                        <span>{pain.intensity}/10</span>
                      </div>

                      <input
                        type="range"
                        min="0"
                        max="10"
                        value={pain.intensity}
                        onChange={(e) =>
                          updatePain(index, "intensity", Number(e.target.value))
                        }
                        className="w-full"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <label>Duration (Hours in Last 24h)</label>
                        <span>{pain.duration}h</span>
                      </div>

                      <input
                        type="range"
                        min="1"
                        max="24"
                        value={pain.duration}
                        onChange={(e) =>
                          updatePain(index, "duration", Number(e.target.value))
                        }
                        className="w-full"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <label>Functional Impact</label>
                        <span>{pain.impact}/10</span>
                      </div>

                      <input
                        type="range"
                        min="0"
                        max="10"
                        value={pain.impact}
                        onChange={(e) =>
                          updatePain(index, "impact", Number(e.target.value))
                        }
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label className="block mb-3 text-zinc-300">
                        Accompanying Symptoms
                      </label>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {Object.keys(symptomsWeights).map((symptom) => (
                          <button
                            key={symptom}
                            type="button"
                            onClick={() => toggleSymptom(index, symptom)}
                            className={`capitalize p-3 rounded-2xl border transition-all ${
                              pain.symptoms.includes(symptom)
                                ? "bg-red-500 border-red-500"
                                : "bg-zinc-800 border-zinc-700"
                            }`}
                          >
                            {symptom}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-black/40 rounded-3xl p-6 border border-zinc-800">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold">Urgency Score</h3>
                          <p className="text-zinc-400 text-sm">
                            AI-assisted triage calculation
                          </p>
                        </div>

                        <div className="text-5xl font-black">{score}</div>
                      </div>

                      <div className="w-full h-5 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${urgency.style.split(" ")[0]}`}
                          style={{
                            width: `${Math.min(parseFloat(score) * 5, 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <button
              type="button"
              onClick={addPain}
              className="w-full bg-white text-black font-bold py-4 rounded-2xl hover:scale-[1.01] transition-all"
            >
              + Add Another Symptom
            </button>
          </div>

          <div className="space-y-6">
            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 sticky top-6">
              <h2 className="text-2xl font-bold mb-5">Triage Summary</h2>

              <div className="space-y-4">
                <div className="bg-zinc-800 rounded-2xl p-4">
                  <div className="text-zinc-400 text-sm mb-1">
                    Patient
                  </div>
                  <div className="font-bold text-lg">
                    {patient.name || "Waiting for input"}
                  </div>
                </div>

                <div className="bg-zinc-800 rounded-2xl p-4">
                  <div className="text-zinc-400 text-sm mb-1">
                    Symptoms Registered
                  </div>
                  <div className="font-black text-4xl">
                    {pains.length}
                  </div>
                </div>

                {highestCase && (
                  <div className="bg-red-500 rounded-2xl p-5 text-white">
                    <div className="text-sm opacity-80 mb-1">
                      Highest Priority Case
                    </div>

                    <div className="text-2xl font-black mb-2">
                      {highestCase.name || "Unnamed Symptom"}
                    </div>

                    <div className="text-lg">
                      Score: {calculateScore(highestCase)}
                    </div>
                  </div>
                )}

                <div className="bg-zinc-800 rounded-2xl p-4">
                  <h3 className="font-bold mb-3">Hospital Queue Logic</h3>

                  <div className="space-y-3 text-sm text-zinc-300">
                    <div className="flex justify-between">
                      <span>Green</span>
                      <span>Low Priority</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Yellow</span>
                      <span>Moderate</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Orange</span>
                      <span>High Priority</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Red</span>
                      <span>Immediate</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full bg-red-500 hover:bg-red-400 transition-all rounded-2xl py-4 font-black text-lg"
                >
                  Send to Emergency Queue
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
