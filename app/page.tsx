"use client";

import { useEffect, useMemo, useState } from "react";

type Article = {
  조: string;
  제목: string;
  본문: string;
};

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    fetch("/조항데이터.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("조항 데이터를 불러오지 못했습니다.");
        }
        return response.json();
      })
      .then((data: Article[]) => setArticles(data))
      .catch((error) => {
        console.error(error);
        alert("조항데이터.json을 확인해주세요.");
      });
  }, []);

  const filteredArticles = useMemo(() => {
    const query = keyword.trim().toLowerCase();

    if (!query) {
      return articles;
    }

    return articles.filter((article) => {
      const title = article.제목.toLowerCase();
      const body = article.본문.toLowerCase();

      return title.includes(query) || body.includes(query);
    });
  }, [articles, keyword]);

  const summarize = (text: string) => {
    const cleaned = text.replace(/\s+/g, " ").trim();

    if (cleaned.length <= 150) {
      return cleaned;
    }

    return `${cleaned.slice(0, 150)}...`;
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <section className="bg-slate-900 px-6 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold text-sky-300">
            행정안전부 디지털정부실
          </p>

          <h1 className="text-3xl font-bold md:text-5xl">
            행정정보 통합관리 기본법 조항 검색
          </h1>

          <p className="mt-5 max-w-3xl leading-7 text-slate-300">
            가상 「행정정보 통합관리 기본법」의 조항을 검색하고,
            통합관리·공동활용·데이터 표준화 관련 내용을 확인할 수 있습니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-5 md:grid-cols-3">
          <img
            src="/images/카드뉴스1.png"
            alt="행정정보 통합관리 카드뉴스 1"
            className="h-64 w-full rounded-2xl object-cover shadow"
          />
          <img
            src="/images/카드뉴스2.png"
            alt="행정정보 통합관리 카드뉴스 2"
            className="h-64 w-full rounded-2xl object-cover shadow"
          />
          <img
            src="/images/카드뉴스3.png"
            alt="행정정보 통합관리 카드뉴스 3"
            className="h-64 w-full rounded-2xl object-cover shadow"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <label
            htmlFor="search"
            className="mb-3 block text-lg font-semibold"
          >
            조항 검색
          </label>

          <input
            id="search"
            type="text"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="예: 기본계획, 공동활용, 개인정보, 데이터 표준"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />

          <p className="mt-4 font-semibold text-sky-700">
            결과 {filteredArticles.length}건
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredArticles.map((article) => (
            <article
              key={article.조}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-bold text-sky-700">
                  {article.조}
                </span>

                <span className="text-sm text-slate-400">
                  행정정보 통합관리 기본법
                </span>
              </div>

              <h2 className="text-xl font-bold">{article.제목}</h2>

              <p className="mt-4 leading-7 text-slate-600">
                {summarize(article.본문)}
              </p>
            </article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="mt-8 rounded-2xl bg-white p-10 text-center text-slate-500 shadow-sm">
            검색 결과가 없습니다.
          </div>
        )}
      </section>
    </main>
  );
}