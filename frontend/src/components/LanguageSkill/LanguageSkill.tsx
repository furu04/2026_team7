import './LanguageSkill.css';
import getIconUrl from '../../utils/getIcon';
import { getLanguageColor } from '../../utils/languageColor';

type Props = {
  language: string;
  score: number;
  maxScore?: number;
};

const LanguageSkill = (props: Props) => {
  const { language, score, maxScore = 100 } = props;

  const mainColor = getLanguageColor(language);
  const percentage = Math.min(Math.max(0, (score / maxScore) * 100), 100);

  return (
    <div className="skill">
      <div className="skill-left">
        <img
          alt={language}
          className="skill-icon"
          src={getIconUrl(language)}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "/icon.png";
          }}
        />
        <span className="skill-name">{language}</span>
      </div>

      <div className="skill-bar">
        <div
          className="skill-fill"
          style={{
            width: `${percentage}%`,
            backgroundColor: mainColor,
          }}
        >
          {/* CSSの::afterがこの色を継承して光る線になります */}
        </div>
      </div>

      <div className="skill-score">{score.toLocaleString()}</div>
    </div>
  );
};

export default LanguageSkill;
