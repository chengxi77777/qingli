from fastapi import APIRouter, Query

router = APIRouter()


@router.get("/recommend")
async def get_recommendations(
    user_id: str = Query(..., description="用户ID"),
    school_id: str = Query("", description="学校ID"),
    page: int = Query(1, ge=1),
    size: int = Query(20, ge=1, le=50),
):
    """
    获取推荐内容
    MVP阶段：本校热门(50%) + 全站热门(30%) + 关注动态(20%)
    """
    # TODO: 接入Redis热度数据
    return {
        "items": [],
        "page": page,
        "size": size,
        "total": 0,
    }
