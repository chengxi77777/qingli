from fastapi import APIRouter, Path

router = APIRouter()


@router.get("/ability/{user_id}")
async def get_ability_profile(user_id: int = Path(..., description="用户ID")):
    """
    获取用户能力图谱
    五维雷达图：学习能力/实践能力/社交能力/创新能力/领导能力
    """
    # TODO: 从MySQL读取用户行为数据并计算
    return {
        "user_id": user_id,
        "total_score": 0,
        "dimensions": {
            "learning": {"name": "学习能力", "score": 0},
            "practice": {"name": "实践能力", "score": 0},
            "social": {"name": "社交能力", "score": 0},
            "innovation": {"name": "创新能力", "score": 0},
            "leadership": {"name": "领导能力", "score": 0},
        },
    }
