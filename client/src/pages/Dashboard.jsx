import FeatureCard from "../components/FeatureCard";
import features from "../data/features";

console.log(features);
console.log(features[0]);
console.log(Object.keys(features[0]));

function Dashboard() {

  console.log("Features:", features);

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">

      <div className="mb-10">
    
        <h1 className="text-4xl font-bold text-gray-800">
          Selamat Datang 👋
        </h1>

        <p className="text-gray-500 mt-3 text-lg">
          AI Academic Assistant membantu mahasiswa belajar,
          memahami materi, membuat soal, menerjemahkan teks,
          dan berdiskusi menggunakan AI.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          console.log("Feature.path =", feature.path);

          return (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              path={feature.path}
            />
          );
        })}
      </div>

    </main>
  );
}

export default Dashboard;